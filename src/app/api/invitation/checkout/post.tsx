import {authOptions} from "@/auth-config";
import {invoiceClient} from "@/helpers/xendit";
import {BadRequestError, NotAcceptableError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import getMinimal from "@/repositories/server/invitation/get-minimal";
import deleteByCreator from "@/repositories/server/invoice/delete-by-creator";
import getIds from "@/repositories/server/invoice/get-ids";
import save from "@/repositories/server/invoice/save";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";
import {InvoiceItem} from "xendit-node/invoice/models";

/**
 * Bayar undangan sesuai role (seller / consumer)
 */
export async function POST(req: NextRequest) {
  try {
    // check body
    const data = await req.json();
    try {
      if(!data.invitations) throw new Error();
      if(!(data.invitations.length > 0)) throw new Error();
      if(data.invitations.length > 10) throw new Error();
    } catch {
      throw new BadRequestError("invitations");
    }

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
      const invData = await getMinimal(invitation);
      if(!invData) throw new NotAcceptableError("Beberapa undangan tidak valid");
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
      await save({
        creator: session.user.id,
        customer: session.user.name ?? "",
        items: items,
        price: BigInt(totalPrice),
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
        msg: "Berhasil",
        url: transaction.invoiceUrl,
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}