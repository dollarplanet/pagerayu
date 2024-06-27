"use server";
import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {invoiceClient} from "@/helpers/xendit";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import {InvoiceItem} from "xendit-node/invoice/models";
import {z} from "zod";

const schema = z.string().array().min(1).max(10);

export default async function(formData: FormData) {
  // check body
  const datas = [...formData.keys()];
  let data = [] as string[];

  if((datas.length > 0)) {
    if(datas[0].includes("$ACTION_ID_")) {
      data = datas.slice(1, datas.length);
    } else {
      data = datas;
    }
  }

  try {
    schema.parse(data);
  } catch {
    return;
  }


  // check caller access
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    throw new Error();
  }

  // check invitation valid
  const invDatas = await prismaServer.invitation.findMany({
    where: {
      url: {
        in: data,
      }
    }
  });

  for(const invData of invDatas) {
    if(invData.status == STATUS.PAIDEXPIRED) throw new Error();
    if(invData.trashedAt) throw new Error();
    if(invData.status == STATUS.PAID) throw new Error();
  }

  // Total price
  const totalPrice = invDatas.reduce((prev, curr) => prev + curr.tag, 0);

  // Get User
  const user = await prismaServer.user.findUniqueOrThrow({
    where: {
      email: session.email,
    },
    select: {
      id: true,
      name: true,
      email: true,
    }
  });

  // expire other invoice
  const pendings = await prismaServer.invoicePending.findMany({
    select: {
      invoiceId: true
    },
    where: {
      creator: user.id,
    }
  });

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
          creator: user.id,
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
    price: inv.tag,
    referenceId: inv.url,
    quantity: 1,
    url: `https://www.pagerayu.com/from/${inv.url}`,
  }));

  const transactionId = "INV/" + data[0] + "/" + Date.now();
  const transaction = await invoiceClient.createInvoice({
    data: {
      externalId: transactionId,
      successRedirectUrl: process.env.XENDIT_SUCCESS_REDIRECT,
      failureRedirectUrl: process.env.XENDIT_FAILURE_REDIRECT,
      amount: totalPrice,
      currency: "IDR",
      customer: {
        id: user.email!,
        email: user.email,
        givenNames: user.name,
      },
      items: items,
      payerEmail: user.email ?? "",
      shouldSendEmail: true,
    }
  });

  try {
    await prismaServer.invitation.updateMany({
      data: {
        status: STATUS.WAITPAYMENT,
      },
      where: {
        url: {
          in: data,
        }
      }
    });

    // save to pending
    await prismaServer.invoicePending.create({
      data: {
        creator: user.id,
        customer: user.name ?? "",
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

    throw new Error();
  }

  revalidatePath("/checkout");
  return redirect(transaction.invoiceUrl);
}