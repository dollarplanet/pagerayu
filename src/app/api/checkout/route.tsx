import {invoiceClient} from "@/helpers/xendit";
import {BadRequestError, NotAcceptableError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import {extractUser, getAccessGroup} from "@/repositories/server/auth-repository";
import {getInvitationById} from "@/repositories/server/invitation-repository";
import {deleteInvoice, getInvoiceId, saveInvoice} from "@/repositories/server/invoice-repository";
import {NextRequest} from "next/server";
import {InvoiceItem} from "xendit-node/invoice/models";

async function callerHaveAccess(req: NextRequest) {
  const caller = await extractUser(req);
  const access = await getAccessGroup("invitation__transaction");
  if(!caller.app_metadata.role) throw new PermissionDeniedError();
  if(!access.includes(caller.app_metadata.role)) throw new PermissionDeniedError();

  return caller;
}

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
    const caller = await callerHaveAccess(req);

    // consumer only have 1 quota
    let price = 35000;
    if(caller.app_metadata.role === null) {
      price = 65000;
      const pass = data.invitations.length === 1;
      if(!pass) throw new NotAcceptableError("Anda hanya dapat membeli 1 undangan");
    }

    // check invitation valid
    const invDatas = [];
    let totalPrice = 0;
    for(const invitation of data.invitations) {
      const invData = await getInvitationById(invitation, caller.id);
      if(invData.status >= 40) throw new NotAcceptableError("Beberapa undangan sudah kadaluarsa");
      if(invData.status >= 30) throw new NotAcceptableError("Beberapa undangan ada di tempat sampah");
      if(invData.status >= 20) throw new NotAcceptableError("Beberapa undangan sudah dibayar");
      totalPrice += price;
      invDatas.push(invData);
    }

    // expire other invoice
    const pendings = await getInvoiceId(caller.id);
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
      await deleteInvoice(caller.id);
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
          id: caller.id,
          phoneNumber: caller.user_metadata.phone,
          email: caller.email,
          givenNames: caller.user_metadata.name,
        },
        items: items,
        payerEmail: caller.email,
        shouldSendEmail: true,
      }
    });

    try {
      await saveInvoice({
        creator: caller.id,
        customer: caller.user_metadata.name,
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