import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {NextRequest} from "next/server";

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
  const body = new MidtransRequest(await req.json());

  if(body.transactionStatus === "pending") {
    // update transaction status
    await prismaServer.transactionPending.update({
      where: {
        orderId: body.orderId,
      },
      data: {
        status: 1,
      }
    });
  } else if(body.transactionStatus === "settlement") {
    //get pending invoice
    await prismaServer.$transaction(async (tr) => {
      const invDB = await tr.transactionPending.findFirst({
        where: {
          orderId: body.orderId,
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
            creator: invDB.creator,
            orderId: invDB.orderId,
            url: invDB.url,
            query: (invDB.items)
              .reduce((acc, curr) => {
                return acc + " " + curr.name.replace("(", "").replace(")", "").replace("&", "");
              }, "")
              .replace(/\s+/g, " ") + " " + invDB.orderId,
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
            const remain = event.challengeRemain - invDB.items.length;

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
}