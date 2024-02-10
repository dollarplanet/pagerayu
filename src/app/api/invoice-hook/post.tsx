import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import deleteById from "@/repositories/server/invoice/delete-by-id";
import getItems from "@/repositories/server/invoice/get-items";
import paidNow from "@/repositories/server/invoice/paid-now";
import {NextRequest} from "next/server";

export async function POST(req: NextRequest) {
  try {
    // verify request token
    const token = req.headers.get("x-callback-token");
    if(token !== process.env.XENDIT_WEBHOOK_TOKEN) throw new PermissionDeniedError();

    const invoice = await req.json();

    if(invoice.status === "EXPIRED") {
      deleteById(invoice.id);
    } else if(invoice.status === "PAID") {
      const invDB = await getItems(invoice.id);
      if(invDB) {
        await paidNow({
          items: invDB.items,
          invoiceId: invoice.id,
          method: invoice.payment_method,
          channel: invoice.payment_channel,
          paidAt: new Date(Date.parse(invoice.paid_at)),
          amount: invoice.amount,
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