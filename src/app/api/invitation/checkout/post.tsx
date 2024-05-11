import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {invoiceClient} from "@/helpers/xendit";
import {NotAcceptableError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import getIds from "@/repositories/invoice/get-ids";

import {NextRequest} from "next/server";
import {InvoiceItem} from "xendit-node/invoice/models";
import {z} from "zod";

export async function POST(req: NextRequest) {
  try {
    // check body
    const schema = z.object({
      invitations: z.number().array().min(1).max(10),
    });
    const data: z.infer<typeof schema> = await req.json();
    schema.parse(data);

    // check caller access
    const session = await auth();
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
      const invData = await prismaServer.invitation.findFirstOrThrow({
        where: {
          id: invitation
        },
      });
      if(invData.status >= 40) throw new NotAcceptableError("Beberapa undangan sudah kadaluarsa");
      if(invData.status >= 30) throw new NotAcceptableError("Beberapa undangan ada di tempat sampah");
      if(invData.status >= 20) throw new NotAcceptableError("Beberapa undangan sudah dibayar");
      totalPrice += price;
      invDatas.push(invData);
    }

    // expire other invoice
    const pendings = await getIds(session.user.email!);
    for(const pending of pendings) {
      try {
        await invoiceClient.expireInvoice({
          invoiceId: pending.invoiceId ?? "",
        });
      } catch {
        continue;
      }
    }

    try {
      await prismaServer.$transaction(async (tr) => {
        const res = await tr.invoicePending.delete({
          where: {
            creator: session.user.email!,
          },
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
            reason: "Pembuatan invoice baru",
          }
        });
      });
    } catch(err: any) {
      if(err.code != "P2025") throw err;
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
          id: session.user.email!,
          email: session.user.email,
          givenNames: session.user.name,
        },
        items: items,
        payerEmail: session.user.email ?? "",
        shouldSendEmail: true,
      }
    });

    try {
      for(const id of data.invitations.map((val) => val)) {
        await prismaServer.invitation.update({
          data: {
            status: 15,
          },
          where: {
            id: id,
          }
        });
      }

      // save to pending
      await prismaServer.invoicePending.create({
        data: {
          creator: session.user.email!,
          customer: session.user.name ?? "",
          externalId: transaction.externalId,
          invoiceId: transaction.id,
          items: items as any,
          price: totalPrice,
          url: transaction.invoiceUrl,
          expiredAt: transaction.expiryDate,
        },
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