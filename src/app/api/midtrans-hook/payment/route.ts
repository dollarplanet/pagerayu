import { prismaServer } from "@/helpers/db";
import { STATUS } from "@/helpers/status";
import { oneDay } from "@/helpers/utils";
import { revalidatePath } from "next/cache";
import { NextRequest } from "next/server";
import { createHash } from "crypto";

class MidtransRequest {
  transactionTime: Date;
  transactionStatus: string;
  transactionId: string;
  statusMessage: string;
  statusCode: string;
  signatureKey: string;
  paymentType: string;
  orderId: string;
  merchantId: string;
  grossAmount: number;
  fraudStatus: string;
  currency: string;

  constructor(data: any) {
    this.transactionTime = new Date(data.transaction_time);
    this.transactionStatus = data.transaction_status;
    this.transactionId = data.transaction_id;
    this.statusMessage = data.status_message;
    this.statusCode = data.status_code;
    this.signatureKey = data.signature_key;
    this.paymentType = data.payment_type;
    this.orderId = data.order_id;
    this.merchantId = data.merchant_id;
    this.grossAmount = parseInt(data.gross_amount);
    this.fraudStatus = data.fraud_status;
    this.currency = data.currency;
  }
}

export async function POST(req: NextRequest) {
  const raw = await req.json();
  const body = new MidtransRequest(raw);

  // verify signature
  const expectedSignature = createHash("sha512").update(body.orderId + body.statusCode + raw.gross_amount + process.env.MIDTRANS_SERVER_KEY!).digest("hex");
  if (body.signatureKey !== expectedSignature) {
    return new Response(null, { status: 403 });
  }

  // processing
  if (body.transactionStatus === "pending") {
    await prismaServer.$transaction(async (tr) => {
      // update transaction status
      const updated = await tr.transactionPending.update({
        where: {
          orderId: body.orderId,
        },
        data: {
          status: 1,
        },
        select: {
          items: true,
        }
      });

      // updae invitation status
      await tr.invitation.updateMany({
        data: {
          status: STATUS.WAITPAYMENT,
        },
        where: {
          url: {
            in: updated.items.map((val) => val.url),
          },
        }
      });
    });

    return new Response(
      JSON.stringify({ message: "Berhasil" }),
      {
        headers: {
          "Content-Type": "application/json"
        }
      },
    );
  } else if (["expire", "cancel", "deny", "failure"].includes(body.transactionStatus)) {
    await prismaServer.$transaction(async (tr) => {
      const old = await tr.transactionPending.findUnique({
        where: {
          orderId: body.orderId,
        },
        select: {
          items: {
            select: {
              url: true
            }
          },
        }
      });

      // update invitation status
      await tr.invitation.updateMany({
        where: {
          url: {
            in: (old?.items ?? []).map((item) => item.url),
          },
        },
        data: {
          status: STATUS.UNPAID,
        },
      });

      // delete invoice from pending table
      await prismaServer.transactionPending.deleteMany({
        where: {
          orderId: body.orderId,
        }
      });
    });


    return new Response(
      JSON.stringify({ message: "Berhasil" }),
      {
        headers: {
          "Content-Type": "application/json"
        }
      },
    );
  } else if (body.transactionStatus === "settlement") {
    //get pending invoice
    await prismaServer.$transaction(async (tr) => {
      const transactionPending = await tr.transactionPending.findFirst({
        where: {
          orderId: body.orderId,
        },
        include: {
          items: true,
        }
      });

      if (transactionPending) {
        // update invitation status
        await tr.invitation.updateMany({
          data: {
            status: STATUS.PAID,
            updatedAt: new Date(),
            expiredAt: new Date((new Date()).getTime() + (oneDay * 365)),
          },
          where: {
            url: {
              in: transactionPending.items.map((val) => val.url),
            },
          }
        });

        // delete old success message 
        await tr.successMessage.deleteMany({
          where: {
            creator: transactionPending.creator,
          }
        });

        // create success message
        await tr.successMessage.create({
          data: {
            message: transactionPending.items.map((val) => val.url).join(", "),
            creator: transactionPending.creator,
          }
        });

        // delete invoice from pending table
        await tr.transactionPending.deleteMany({
          where: {
            orderId: body.orderId,
          }
        });

        const successCreated = await tr.transactionSuccess.create({
          select: {
            id: true,
          },
          data: {
            price: body.grossAmount,
            method: body.paymentType,
            creator: transactionPending.creator,
            orderId: transactionPending.orderId,
            url: transactionPending.url,
            query: (transactionPending.items)
              .reduce((acc, curr) => {
                return acc + " " + curr.name.replace("(", "").replace(")", "").replace("&", "");
              }, "")
              .replace(/\s+/g, " ") + " " + transactionPending.orderId,
          }
        });

        // add success items
        await tr.itemSuccess.createMany({
          data: transactionPending.items.map((val) => ({
            name: val.name,
            price: val.price,
            url: val.url,
            transactionId: successCreated.id,
          })),
        });

        // select user
        const buyer = await tr.user.findFirstOrThrow({
          select: {
            role: true,
            eventRoll: true,
            voucherActive: true,
            eventActive: true,
          },
          where: {
            id: transactionPending.creator,
          }
        });

        // if seller
        if ((buyer.role === "SELLER")) {
          // select current active event 
          const event = await tr.eventActive.findFirst({
            select: {
              id: true,
              challenge: true,
              challengeRemain: true,
            },
            where: {
              seller: transactionPending.creator,
            }
          });

          if (event) {
            // check challenge remain
            const remain = event.challengeRemain - transactionPending.items.length;

            if (remain <= 0) {
              // save event into disable
              const disabledEvent = await tr.eventDisable.create({
                data: {
                  seller: transactionPending.creator,
                  challenge: event.challenge,
                  isSuccess: true,
                }
              });

              // create new voucher
              await tr.voucherActive.upsert({
                where: {
                  seller: transactionPending.creator,
                },
                create: {
                  seller: transactionPending.creator,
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
                  seller: transactionPending.creator,
                }
              });
            }
          } else if (buyer.eventRoll && !buyer.voucherActive && !buyer.eventActive && process.env.EVENT_CHALLENGE) {
            // create event
            await tr.eventActive.create({
              data: {
                challenge: parseInt(process.env.EVENT_CHALLENGE),
                challengeRemain: parseInt(process.env.EVENT_CHALLENGE),
                seller: transactionPending.creator,
              }
            });
          }
        }
      }
    });

    revalidatePath("/invitation");
    revalidatePath("/checkout");

    return new Response(
      JSON.stringify({ message: "Berhasil" }),
      {
        headers: {
          "Content-Type": "application/json"
        }
      },
    );
  }

  throw new Error();
}