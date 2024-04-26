import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import updateOffInvoice from "@/repositories/invitation/update-off-invoice";
import deleteById from "@/repositories/invoice/delete-by-id";
import getItems from "@/repositories/invoice/get-items";
import getItemsFail from "@/repositories/invoice/get-items-fail";
import paidNow from "@/repositories/invoice/paid-now";
import {NextRequest} from "next/server";

/**
 * Fungsi ini digunakan untuk menangani permintaan POST pada webhook invoice.
 * Proses:
 * - Memverifikasi token permintaan.
 * - Memproses invoice berdasarkan statusnya (PAID atau EXPIRED).
 * - Mengembalikan respons dengan pesan "Berhasil" dalam format JSON.
 * - Jika terjadi kesalahan, akan mengembalikan error yang sesuai.
 */
// PAID
// EXPIRED

export async function POST(req: NextRequest) {
  try {
    // verify request token
    const token = req.headers.get("x-callback-token");
    if(token !== process.env.XENDIT_WEBHOOK_TOKEN) throw new PermissionDeniedError();

    const invoice = await req.json();

    if(invoice.status === "EXPIRED") {
      const invDB = await getItemsFail(invoice.id);
      await updateOffInvoice((invDB?.items as any).map((val: any) => val?.referenceId));
      await deleteById(invoice.id);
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