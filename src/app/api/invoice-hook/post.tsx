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

    const incoming = await req.json();

    if(incoming.status === "EXPIRED") {
      await prismaServer.$transaction(async (tr) => {
        // get old invoice
        const oldInvoice = await tr.transactionPending.findFirst({
          where: {
            extId: incoming.external_id,
          },
          include: {
            items: true,
          }
        });

        if(oldInvoice) {
          // update invitation status
          for(const url of oldInvoice.items.map((val) => val.url)) {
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
          await tr.transactionPending.deleteMany({
            where: {
              id: oldInvoice.id,
            }
          });

          // save invoice to fail
          const failCreated = await tr.transactionFail.create({
            select: {
              id: true,
            },
            data: {
              creator: oldInvoice.creator,
              expiredAt: oldInvoice.expiredAt,
              extId: oldInvoice.extId,
              invId: oldInvoice.invId,
              price: oldInvoice.price,
              url: oldInvoice.url,
              method: "FAIL",
            }
          });

          // add fail items
          await tr.itemFail.createMany({
            data: oldInvoice.items.map((val) => ({
              name: val.name,
              price: val.price,
              url: val.url,
              transactionId: failCreated.id,
            })),
          });
        }
      });
    } else if(incoming.status === "PAID") {
      //get pending invoice
      await prismaServer.$transaction(async (tr) => {
        const invDB = await tr.transactionPending.findFirst({
          where: {
            extId: incoming.external_id,
          },
          include: {
            items: true,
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
                in: invDB.items.map((val) => val.url),
              },
            }
          });

          // delete invoice from pending table
          await tr.transactionPending.deleteMany({
            where: {
              extId: incoming.external_id,
            }
          });

          const successCreated = await tr.transactionSuccess.create({
            select: {
              id: true,
            },
            data: {
              price: invDB.price,
              expiredAt: invDB.expiredAt,
              paidAt: new Date(Date.parse(incoming.paid_at)),
              method: incoming.payment_method,
              creator: invDB.creator,
              extId: invDB.extId,
              invId: invDB.invId,
              url: invDB.url,
              paidAmount: incoming.amount,
              channel: incoming.payment_channel,
              query: (invDB.items)
                .reduce((acc, curr) => {
                  return acc + " " + curr.name.replace("(", "").replace(")", "").replace("&", "");
                }, "")
                .replace(/\s+/g, " ") + " " + invDB.extId,
            }
          });

          // add success items
          await tr.itemSuccess.createMany({
            data: invDB.items.map((val) => ({
              name: val.name,
              price: val.price,
              url: val.url,
              transactionId: successCreated.id,
            })),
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
          if((role === "seller")) {
            // select current active event 
            const event = await tr.eventActive.findFirst({
              select: {
                id: true,
                challenge: true,
                challengeRemain: true,
              },
              where: {
                seller: invDB.creator,
              }
            });

            if(event) {
              // check challenge remain
              const remain = event.challengeRemain - (invDB.items as any).length;

              if(remain <= 0) {
                // save event into disable
                const disabledEvent = await tr.eventDisable.create({
                  data: {
                    seller: invDB.creator,
                    challenge: event.challenge,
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
                    id: event.id,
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