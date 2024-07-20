"use server";
import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {invoiceClient} from "@/helpers/xendit";
import {checkoutSchema} from "@/schemas/checkout-schema";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import {parseAsync} from "valibot";
import {InvoiceItem, Invoice} from "xendit-node/invoice/models";

export default async function(dat: string[]) {
  // check body
  const usingVoucher = dat.includes("VOUCHER");
  dat = dat.filter(val => val != "VOUCHER");

  try {
    await parseAsync(checkoutSchema, dat);
  } catch {
    return "Data tidak valid";
  }

  const data = dat.map(val => parseInt(val));

  // check caller access
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    throw new Error();
  }

  // check invitation valid
  let invDatas = await prismaServer.invitation.findMany({
    where: {
      id: {
        in: data,
      }
    },
    orderBy: {
      tag: "desc",
    }
  });

  for(const invData of invDatas) {
    if(invData.status == STATUS.PAIDEXPIRED) throw new Error();
    if(invData.trashedAt) throw new Error();
    if(invData.status == STATUS.PAID) throw new Error();
  }

  // Get User
  const user = await prismaServer.user.findUniqueOrThrow({
    where: {
      email: session.email,
    },
    select: {
      name: true,
      eventRoll: true,
    }
  });

  // check has voucher
  const activeVoucherCount = await prismaServer.voucherActive.count({
    where: {
      seller: session.id,
    }
  });

  // voucher process
  let invUsingVoucher = "";
  if(usingVoucher && (session.role == "seller") && (activeVoucherCount > 0)) {
    const freeInv = invDatas[0];
    const externalId = `VOUCHER-${freeInv.url}-${(new Date()).getTime()}`;

    await prismaServer.$transaction(async (trs) => {
      // update invitation status
      await trs.invitation.update({
        data: {
          status: STATUS.PAID,
          updatedAt: new Date(),
          expiredAt: new Date((new Date).getTime() + (86400000 * 365)),
        },
        where: {
          url: freeInv.url,
        }
      });

      // disable voucher
      const res = await trs.voucherActive.delete({
        where: {
          seller: session.id,
        },
      });

      const voucherCreated = await trs.voucherDisable.create({
        data: {
          claimed: true,
          eventId: res.eventId,
          seller: res.seller,
        }
      });

      // create invoice
      const createResult = await trs.transactionSuccess.create({
        select: {
          id: true,
        },
        data: {
          method: "VOUCHER",
          channel: "VOUCHER",
          voucherId: voucherCreated.id,
          creator: session.id,
          extId: externalId,
          invId: externalId,
          paidAmount: 0,
          query: `${externalId} ${freeInv.url} (${freeInv.man} & ${freeInv.woman})`,
          price: 0,
          url: "",
          expiredAt: new Date(),
        }
      });

      // add items
      await trs.itemSuccess.create({
        data: {
          name: `${freeInv.url} (${freeInv.man} & ${freeInv.woman})`,
          price: 0,
          url: freeInv.url,
          transactionId: createResult.id,
        }
      });

      // create new event
      if(user.eventRoll) {
        await trs.eventActive.create({
          data: {
            challenge: process.env.EVENT_CHALLENGE ? parseInt(process.env.EVENT_CHALLENGE) : 10,
            challengeRemain: process.env.EVENT_CHALLENGE ? parseInt(process.env.EVENT_CHALLENGE) : 10,
            seller: session.id,
          }
        });
      }
    });

    // remove invitation that used voucher
    invDatas = invDatas.filter((val) => val.url != freeInv.url);
    if(invDatas.length == 0) {
      return redirect(`/invitation/success?voucher=${freeInv.url}&invoice=${externalId}`);
    } else {
      invUsingVoucher = freeInv.url;
    }
  }


  let xenditInv: Invoice | undefined = undefined;
  try {
    await prismaServer.$transaction(async (trs) => {
      // Total price
      const totalPrice = invDatas.reduce((prev, curr) => prev + curr.tag, 0);

      // create invoice
      const items: InvoiceItem[] = invDatas.map((inv) => ({
        name: `${inv.url} (${inv.man} & ${inv.woman})`,
        price: inv.tag,
        referenceId: inv.url,
        quantity: 1,
      }));

      // register invoice to xendit
      const transactionId = "INV-" + data[0] + "-" + Date.now();
      xenditInv = await invoiceClient.createInvoice({
        data: {
          externalId: "INV-" + data[0] + "-" + Date.now(),
          successRedirectUrl: `${process.env.XENDIT_SUCCESS_REDIRECT}?voucher=${invUsingVoucher}&invoice=${transactionId}`,
          failureRedirectUrl: process.env.XENDIT_FAILURE_REDIRECT,
          amount: totalPrice,
          currency: "IDR",
          customer: {
            id: session.email!,
            email: session.email,
            givenNames: user.name,
          },
          items: items,
          payerEmail: session.email ?? "",
          shouldSendEmail: true,
        }
      });

      // update invitation status
      await trs.invitation.updateMany({
        data: {
          status: STATUS.WAITPAYMENT,
          updatedAt: new Date(),
        },
        where: {
          url: {
            in: invDatas.map((val) => val.url),
          }
        }
      });

      // get old invoices
      const oldInvoice = await trs.transactionPending.findMany({
        where: {
          creator: session.id,
        },
        include: {
          items: true,
        },
      });

      // delete old invoice from xendit
      for(const old of oldInvoice) {
        try {
          await invoiceClient.expireInvoice({
            invoiceId: old.invId,
          });
        } catch {
          // do nothing
        }

        // update invitation status
        for(const url of old.items.map((val) => val.url)) {
          // get expiredAt
          const expiredAt = (await trs.invitation.findFirstOrThrow({
            select: {
              expiredAt: true,
            },
            where: {
              url: url,
            }
          })).expiredAt;

          // update status based on expiredAt
          await trs.invitation.update({
            data: {
              status: (expiredAt.getTime() < (new Date).getTime()) ? STATUS.UNPAIDEXPIRED : STATUS.UNPAID,
              updatedAt: new Date(),
            },
            where: {
              url: url,
            }
          });
        }

        // delete old invoice from db
        await trs.transactionPending.delete({
          where: {
            id: old.id,
          }
        });

        // save invoice to fail
        const failCreated = await trs.transactionFail.create({
          select: {
            id: true,
          },
          data: {
            creator: old.creator,
            expiredAt: old.expiredAt,
            extId: old.extId,
            invId: old.invId,
            price: old.price,
            url: old.url,
            method: "FAIL",
          }
        });

        // add fail items
        await trs.itemFail.createMany({
          data: old.items.map((val) => ({
            name: val.name,
            price: val.price,
            url: val.url,
            transactionId: failCreated.id,
          })),
        });
      }

      // save invoice to pending
      const createdTransaction = await trs.transactionPending.create({
        select: {
          id: true,
        },
        data: {
          creator: session.id,
          extId: xenditInv.externalId,
          invId: xenditInv.id!,
          price: totalPrice,
          url: xenditInv.invoiceUrl,
          expiredAt: xenditInv.expiryDate,
        },
      });

      // add items
      await trs.itemPending.createMany({
        data: invDatas.map((inv) => ({
          name: `${inv.url} (${inv.man} & ${inv.woman})`,
          price: inv.tag,
          url: inv.url,
          transactionId: createdTransaction.id,
        })),
      });

    });
  } catch(err: any) {
    // delete xendit invoice if error
    if(xenditInv) {
      try {
        await invoiceClient.expireInvoice({
          invoiceId: (xenditInv as Invoice).id ?? "",
        });
      } catch {
        // do nothing
      }
    }

    throw new Error();
  } finally {
    revalidatePath("/checkout");
  }

  if(xenditInv) {
    return redirect((xenditInv as Invoice).invoiceUrl);
  }
}