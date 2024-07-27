import {prismaServer} from "@/helpers/db";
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

  if (body.transactionStatus === "pending") {
    // update transaction status
    await prismaServer.transactionPending.update({
      where: {
        orderId: body.orderId,
      },
      data: {
        status: 1,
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