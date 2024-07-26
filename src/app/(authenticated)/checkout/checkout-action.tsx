"use server";
import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {createSnap} from "@/helpers/midtrans";
import {STATUS} from "@/helpers/status";
import {checkoutSchema} from "@/schemas/checkout-schema";
import {redirect} from "next/navigation";
import {parseAsync} from "valibot";

export default async function(dat: string[]) {
  // check body
  dat = dat.filter(val => val != "VOUCHER");

  try {
    await parseAsync(checkoutSchema, dat);
  } catch {
    return "Data tidak valid";
  }

  const data = dat.map(val => parseInt(val));

  // check caller access
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    throw new Error();
  }

  // check invitation valid
  const invDatas = await prismaServer.invitation.findMany({
    where: {
      id: {
        in: data,
      }
    },
    orderBy: {
      tag: "desc",
    }
  });

  for(const invData of invDatas) {
    if(invData.status == STATUS.PAIDEXPIRED) throw new Error();
    if(invData.trashedAt) throw new Error();
    if(invData.status == STATUS.PAID) throw new Error();
  }

  // Get User
  const user = await prismaServer.user.findUniqueOrThrow({
    where: {
      email: session.email,
    },
    select: {
      name: true,
      eventRoll: true,
    }
  });

  const totalPrice = invDatas.reduce((prev, curr) => prev + curr.tag, 0);

  // doku
  // const checkoutPage = await dokuCheckout({
  //   amount: totalPrice,
  //   customer: {
  //     name: user.name ?? "",
  //     email: session.email,
  //   },
  //   invoiceNumber: "INV-" + session.id + Date.now(),
  //   items: invDatas.map((inv) => ({
  //     name: `${inv.url} ${inv.man} dan ${inv.woman}`,
  //     price: inv.tag,
  //     id: inv.url,
  //   })),
  // });

  // midtrans
  const checkoutPage = await createSnap({
    transactionDetail: {
      orderId: "INV-" + session.id + Date.now(),
      grossAmount: totalPrice,
    },
    customer: {
      name: user.name ?? "",
      email: session.email,
    },
    items: invDatas.map((inv) => ({
      name: `${inv.url} ${inv.man} dan ${inv.woman}`,
      price: inv.tag,
      quantity: 1,
      id: inv.url,
    })),
  });

  if(checkoutPage) {
    redirect(checkoutPage);
  }
}