import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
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
    if(token !== process.env.XENDIT_WEBHOOK_TOKEN) throw new PermissionDeniedError();

    const invoice = await req.json();

    if(invoice.status === "EXPIRED") {
      const invDB = await prismaServer.invoiceFail.findFirst({
        select: {
          items: true
        },
        where: {
          invoiceId: invoice.id,
        }
      });

      for(const url of(invDB?.items as any).map((val: any) => val?.referenceId)) {
        const expiredAt = (await prismaServer.invitation.findFirstOrThrow({
          select: {
            expiredAt: true,
          },
          where: {
            url: url,
          }
        })).expiredAt;

        await prismaServer.invitation.update({
          data: {
            status: (expiredAt.getTime() < (new Date).getTime()) ? STATUS.UNPAIDEXPIRED : STATUS.UNPAID,
            updatedAt: new Date(),
          },
          where: {
            url: url,
          }
        });
      }

      try {
        await prismaServer.$transaction(async (tr) => {
          const res = await tr.invoicePending.delete({
            where: {
              invoiceId: invoice.id,
            }
          });

          await tr.invoiceFail.create({
            data: {
              customer: res.customer,
              creator: res.creator,
              expiredAt: res.expiredAt,
              externalId: res.externalId,
              invoiceId: res.invoiceId,
              items: res.items as any,
              price: res.price,
              url: res.url,
              reason: "Kadaluarsa",
            }
          });
        });
      } catch {
        // do nothing
      }
    } else if(invoice.status === "PAID") {
      const invDB = await prismaServer.invoicePending.findFirst({
        select: {
          items: true
        },
        where: {
          invoiceId: invoice.id,
        }
      });

      if(invDB) {
        await prismaServer.$transaction(async (tr) => {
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
          const deleted = await tr.invoicePending.delete({
            where: {
              invoiceId: invoice.id,
            }
          });

          await tr.invoiceSuccess.create({
            data: {
              items: deleted.items as any,
              price: deleted.price,
              expiredAt: deleted.expiredAt,
              paidAt: new Date(Date.parse(invoice.paid_at)),
              method: invoice.payment_method,
              creator: deleted.creator,
              externalId: deleted.externalId,
              url: deleted.url,
              invoiceId: deleted.invoiceId,
              customer: deleted.customer,
              paidAmount: invoice.amount,
              channel: invoice.payment_channel,
              query: (deleted.items as any)
                .reduce((acc: any, curr: any) => {
                  return acc + " " + curr.name.replace("(", "").replace(")", "").replace("&", "");
                }, "")
                .replace(/\s+/g, " ") + " " + deleted.externalId,
            }
          });

          // select user role
          const role = (await tr.user.findFirstOrThrow({
            select: {
              role: true,
            },
            where: {
              id: deleted.creator,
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
                seller: deleted.creator,
              }
            });

            if(events.length > 0) {
              // check challenge remain
              const remain = events[0].challengeRemain - (invDB.items as any).length;

              if(remain <= 0) {
                // save event into disable
                const disabledEvent = await tr.eventDisable.create({
                  data: {
                    seller: deleted.creator,
                    challenge: events[0].challenge,
                    isSuccess: true,
                  }
                });

                // create new voucher
                await tr.voucherActive.upsert({
                  where: {
                    seller: deleted.creator,
                  },
                  create: {
                    seller: deleted.creator,
                    eventId: disabledEvent.id,
                  },
                  update: {}
                });

                // delete active event
                await tr.eventActive.delete({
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
                    seller: deleted.creator,
                  }
                });
              }
            }
          }
        });
      }
    }

    return new Response(
      JSON.stringify({
        message: "Berhasil",
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}

// PAID
// EXPIRED