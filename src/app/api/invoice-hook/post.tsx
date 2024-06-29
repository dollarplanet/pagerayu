import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {NextRequest} from "next/server";


/**
 * API endpoint for Xendit webhook.
 *
 * Endpoint expects a POST request with a JSON body containing an invoice data.
 * The request must contain a header `x-callback-token` with the value of XENDIT_WEBHOOK_TOKEN
 * environment variable.
 *
 * If the token is valid, the API will update the status of the corresponding invoice in the database.
 *
 * @param {NextRequest} req Next.js request object
 */
export async function POST(req: NextRequest) {
  try {
    const token = req.headers.get("x-callback-token");
    if(token !== process.env.XENDIT_WEBHOOK_TOKEN) throw new Error();

    const invoice = await req.json();

    if(invoice.status === "EXPIRED") {
      await prismaServer.$transaction(async (tr) => {
        // get old invoice
        const oldInvoice = await tr.invoicePending.findFirst({
          where: {
            invoiceId: invoice.id,
          }
        });

        if(oldInvoice) {
          // update invitation status
          for(const url of(oldInvoice.items as any[]).map((val: any) => val?.referenceId)) {
            // get expiredAt
            const expiredAt = (await tr.invitation.findFirstOrThrow({
              select: {
                expiredAt: true,
              },
              where: {
                url: url,
              }
            })).expiredAt;

            // update status based on expiredAt
            await tr.invitation.update({
              data: {
                status: (expiredAt.getTime() < (new Date).getTime()) ? STATUS.UNPAIDEXPIRED : STATUS.UNPAID,
                updatedAt: new Date(),
              },
              where: {
                url: url,
              }
            });
          }

          // delete old invoice
          await tr.invoicePending.deleteMany({
            where: {
              id: oldInvoice.id,
            }
          });

          // save invoice to fail
          await tr.invoiceFail.create({
            data: {
              customer: oldInvoice.customer,
              creator: oldInvoice.creator,
              expiredAt: oldInvoice.expiredAt,
              externalId: oldInvoice.externalId,
              invoiceId: oldInvoice.invoiceId,
              items: oldInvoice.items as any,
              price: oldInvoice.price,
              url: oldInvoice.url,
              reason: "Kadaluarsa",
            }
          });
        }
      });
    } else if(invoice.status === "PAID") {
      //get pending invoice
      await prismaServer.$transaction(async (tr) => {
        const invDB = await tr.invoicePending.findFirst({
          where: {
            invoiceId: invoice.id,
          }
        });

        if(invDB) {
          // update invitation status
          await tr.invitation.updateMany({
            data: {
              status: STATUS.PAID,
              updatedAt: new Date(),
              expiredAt: new Date((new Date).getTime() + (86400000 * 365)),
            },
            where: {
              url: {
                in: (invDB.items as any[]).map((val: any) => val?.referenceId),
              },
            }
          });

          // delete invoice from pending table
          await tr.invoicePending.deleteMany({
            where: {
              invoiceId: invoice.id,
            }
          });

          await tr.invoiceSuccess.create({
            data: {
              items: invDB.items as any,
              price: invDB.price,
              expiredAt: invDB.expiredAt,
              paidAt: new Date(Date.parse(invoice.paid_at)),
              method: invoice.payment_method,
              creator: invDB.creator,
              externalId: invDB.externalId,
              url: invDB.url,
              invoiceId: invDB.invoiceId,
              customer: invDB.customer,
              paidAmount: invoice.amount,
              channel: invoice.payment_channel,
              query: (invDB.items as any)
                .reduce((acc: any, curr: any) => {
                  return acc + " " + curr.name.replace("(", "").replace(")", "").replace("&", "");
                }, "")
                .replace(/\s+/g, " ") + " " + invDB.externalId,
            }
          });

          // select user role
          const role = (await tr.user.findFirstOrThrow({
            select: {
              role: true,
            },
            where: {
              id: invDB.creator,
            }
          })).role;

          // if seller
          if((role.length > 0) && (role === "seller")) {
            // select current active event 
            const events = await tr.eventActive.findMany({
              select: {
                id: true,
                challenge: true,
                challengeRemain: true,
              },
              where: {
                seller: invDB.creator,
              }
            });

            if(events.length > 0) {
              // check challenge remain
              const remain = events[0].challengeRemain - (invDB.items as any).length;

              if(remain <= 0) {
                // save event into disable
                const disabledEvent = await tr.eventDisable.create({
                  data: {
                    seller: invDB.creator,
                    challenge: events[0].challenge,
                    isSuccess: true,
                  }
                });

                // create new voucher
                await tr.voucherActive.upsert({
                  where: {
                    seller: invDB.creator,
                  },
                  create: {
                    seller: invDB.creator,
                    eventId: disabledEvent.id,
                  },
                  update: {}
                });

                // delete active event
                await tr.eventActive.deleteMany({
                  where: {
                    id: events[0].id,
                  },
                });
              } else {
                // update challenge remain
                await tr.eventActive.update({
                  data: {
                    challengeRemain: remain,
                    updatedAt: new Date(),
                  },
                  where: {
                    seller: invDB.creator,
                  }
                });
              }
            }
          }
        }
      });
    }

    return new Response(
      JSON.stringify({message: "Berhasil"}),
      {
        headers: {
          "Content-Type": "application/json"
        }
      },
    );
  } catch(err: any) {
    return new Response(
      JSON.stringify({error: err.message}),
      {
        headers: {
          "Content-Type": "application/json"
        },
        status: 500
      },
    );
  }
}