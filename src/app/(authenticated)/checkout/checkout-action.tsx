"use server";
import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {invoiceClient} from "@/helpers/xendit";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import {InvoiceItem, Invoice} from "xendit-node/invoice/models";
import {z} from "zod";

const schema = z.string().array().min(1).max(10);

export default async function(formData: FormData) {
  // check body
  const data = [...formData.keys()].filter(value => (value != "#voucher") && !value.includes("$ACTION_ID_"));
  const usingVoucher = formData.get("#voucher")?.toString() == "on";

  try {
    schema.parse(data);
  } catch {
    return;
  }

  // check caller access
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    throw new Error();
  }

  // check invitation valid
  let invDatas = await prismaServer.invitation.findMany({
    where: {
      url: {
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
      id: true,
      name: true,
      email: true,
    }
  });

  // voucher process
  let invUsingVoucher = "";
  if(usingVoucher) {
    const freeInv = invDatas[0];
    const externalId = `VOUCHER/${freeInv.url}/${(new Date()).getTime()}`;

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
          seller: user.id,
        },
      });

      const created = await trs.voucherDisable.create({
        data: {
          claimed: true,
          eventId: res.eventId,
          seller: res.seller,
        }
      });

      // create invoice
      await trs.invoiceSuccess.create({
        data: {
          method: "VOUCHER",
          voucherId: created.id,
          creator: user.id,
          customer: user.name ?? "",
          externalId: externalId,
          invoiceId: externalId,
          items: [{
            name: `${freeInv.url} (${freeInv.man} & ${freeInv.woman})`,
            price: 0,
            referenceId: freeInv.url,
            quantity: 1,
            url: `https://www.pagerayu.com/from/${freeInv.url}`,
          }],
          price: 0,
          url: "",
          expiredAt: new Date(),
        }
      });
    });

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
        url: `https://www.pagerayu.com/from/${inv.url}`,
      }));

      // register invoice to xendit
      const transactionId = "INV/" + data[0] + "/" + Date.now();
      xenditInv = await invoiceClient.createInvoice({
        data: {
          externalId: transactionId,
          successRedirectUrl: `${process.env.XENDIT_SUCCESS_REDIRECT}?voucher=${invUsingVoucher}&invoice=${transactionId}`,
          failureRedirectUrl: process.env.XENDIT_FAILURE_REDIRECT,
          amount: totalPrice,
          currency: "IDR",
          customer: {
            id: user.email!,
            email: user.email,
            givenNames: user.name,
          },
          items: items,
          payerEmail: user.email ?? "",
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

      // get old invoice
      const oldInvoice = await trs.invoiceSuccess.findFirst({
        where: {
          creator: user.id,
        }
      });

      // delete old invoice
      await trs.invoicePending.deleteMany({
        where: {
          creator: user.id,
        },
      });

      // save invoice to fail
      if(oldInvoice) {
        await trs.invoiceFail.create({
          data: {
            customer: oldInvoice.customer,
            creator: oldInvoice.creator,
            expiredAt: oldInvoice.expiredAt,
            externalId: oldInvoice.externalId,
            invoiceId: oldInvoice.invoiceId,
            items: oldInvoice.items as any,
            price: oldInvoice.price,
            url: oldInvoice.url,
            reason: "Pembuatan invoice baru",
          }
        });

        // delete old invoice from xendit
        try {
          await invoiceClient.expireInvoice({
            invoiceId: oldInvoice.invoiceId ?? '',
          });
        } catch {
          // do nothing
        }
      }

      // save invoice to pending
      await trs.invoicePending.create({
        data: {
          creator: user.id,
          customer: user.name ?? "",
          externalId: xenditInv.externalId,
          invoiceId: xenditInv.id,
          items: items as any,
          price: totalPrice,
          url: xenditInv.invoiceUrl,
          expiredAt: xenditInv.expiryDate,
        },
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