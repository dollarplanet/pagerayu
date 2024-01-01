import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import {deleteInvoiceById, getInvoiceById, paidInvitationAtOnce} from "@/repositories/server/invoice-repository";
import {NextRequest} from "next/server";

export async function POST(req: NextRequest) {
  try {
    // verify request token
    const token = req.headers.get("x-callback-token");
    if(token !== process.env.XENDIT_WEBHOOK_TOKEN) throw new PermissionDeniedError();

    const invoice = await req.json();

    if(invoice.status === "EXPIRED") {
      deleteInvoiceById(invoice.id);
    } else if(invoice.status === "PAID") {
      const invDB = await getInvoiceById(invoice.id);
      if(invDB.length > 0) {
        await paidInvitationAtOnce({
          items: invDB[0].items,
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
        msg: "Berhasil",
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}

// PAID
// EXPIRED