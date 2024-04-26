import {authOptions} from "@/auth-config";
import {invoiceClient} from "@/helpers/xendit";
import {NotAcceptableError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import getMinimal from "@/repositories/invitation/get-minimal";
import updateOnInvoice from "@/repositories/invitation/update-on-invoice";
import deleteByCreator from "@/repositories/invoice/delete-by-creator";
import getIds from "@/repositories/invoice/get-ids";
import save from "@/repositories/invoice/save";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";
import {InvoiceItem} from "xendit-node/invoice/models";
import {z} from "zod";

/**
 * POST - Membuat invoice untuk pembelian undangan.
 *
 * Endpoint ini digunakan untuk membuat invoice baru berdasarkan undangan yang dipilih oleh pengguna.
 * Pengguna harus terautentikasi dan memiliki peran 'seller' atau 'consumer'.
 * 
 * Request Body:
 * - invitations: Array of string - ID undangan yang ingin dibeli.
 *
 * Proses:
 * 1. Validasi jumlah undangan yang dibeli sesuai dengan peran pengguna.
 * 2. Memeriksa keberadaan dan status undangan.
 * 3. Membatalkan invoice yang masih tertunda untuk pengguna yang sama.
 * 4. Membuat invoice baru dengan status pending.
 *
 * Respon:
 * - Sukses: Mengembalikan detail invoice yang telah dibuat.
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika undangan tidak valid atau melebihi kuota.
 */

export async function POST(req: NextRequest) {
  try {
    // check body
    const schema = z.object({
      invitations: z.string().array().min(1).max(10),
    });
    const data: z.infer<typeof schema> = await req.json();
    schema.parse(data);

    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    // consumer only have 1 quota
    let price = 35000;
    if(session.role === "consumer") {
      price = 65000;
      const pass = data.invitations.length === 1;
      if(!pass) throw new NotAcceptableError("Anda hanya dapat membeli 1 undangan");
    }

    // check invitation valid
    const invDatas = [];
    let totalPrice = 0;
    for(const invitation of data.invitations) {
      const invData = await getMinimal(BigInt(invitation));
      if(invData.status >= 40) throw new NotAcceptableError("Beberapa undangan sudah kadaluarsa");
      if(invData.status >= 30) throw new NotAcceptableError("Beberapa undangan ada di tempat sampah");
      if(invData.status >= 20) throw new NotAcceptableError("Beberapa undangan sudah dibayar");
      totalPrice += price;
      invDatas.push(invData);
    }

    // expire other invoice
    const pendings = await getIds(session.user.id);
    for(const pending of pendings) {
      try {
        await invoiceClient.expireInvoice({
          invoiceId: pending.invoice_id ?? "",
        });
      } catch {
        continue;
      }
    }

    try {
      await deleteByCreator(session.user.id);
    } catch(err: any) {
      if (err.code != "P2025") throw err;
    }

    // create invoice
    const items: InvoiceItem[] = invDatas.map((inv) => ({
      name: `${inv.url} (${inv.man} & ${inv.woman})`,
      price: price,
      referenceId: inv.url,
      quantity: 1,
      url: `https://www.pagerayu.com/from/${inv.url}`,
    }));

    const transactionId = "INV/" + data.invitations[0] + "/" + Date.now();
    const transaction = await invoiceClient.createInvoice({
      data: {
        externalId: transactionId,
        amount: totalPrice,
        currency: "IDR",
        customer: {
          id: session.user.id,
          email: session.user.email,
          givenNames: session.user.name,
        },
        items: items,
        payerEmail: session.user.email ?? "",
        shouldSendEmail: true,
      }
    });

    try {
      await updateOnInvoice(data.invitations.map((val) => BigInt(val)));
      await save({
        creator: session.user.id,
        customer: session.user.name ?? "",
        items: items,
        price: totalPrice,
        expired_at: transaction.expiryDate,
        external_id: transaction.externalId,
        url: transaction.invoiceUrl,
        invoice_id: transaction.id,
      });
    } catch {
      invoiceClient.expireInvoice({
        invoiceId: transaction.id ?? "",
      });
      throw new NotAcceptableError("Transaksi lebih dari satu");
    }

    return new Response(
      JSON.stringify({
        message: "Berhasil",
        url: transaction.invoiceUrl,
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}