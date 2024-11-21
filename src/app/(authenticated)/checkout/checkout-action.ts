"use server";
import { currentSession } from "@/helpers/current-session";
import { prismaServer } from "@/helpers/db";
import { isForbidden } from "@/helpers/is-forbidden";
import { cancelSnap, createSnap } from "@/helpers/midtrans";
import { STATUS } from "@/helpers/status";
import { checkoutSchema } from "@/schemas/checkout-schema";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { parseAsync } from "valibot";

export async function checkoutAction(data: number[]) {
  try {
    await parseAsync(checkoutSchema, data);
  } catch (err: any) {
    // eslint-disable-next-line no-console
    console.error(err);
    return "Data tidak valid";
  }

  // check caller access
  const session = await currentSession();

  if (!session) {
    throw new Error();
  }

  if (await isForbidden(session.role, "CHECKOUT_PROCESS")) {
    redirect("/raise/forbidden");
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

  for (const invData of invDatas) {
    if (invData.status >= STATUS.PAID) throw new Error();
    if (invData.trashedAt) throw new Error();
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
  const orderId = "INV" + session.id + Date.now() + data[0];
  const items = invDatas.map((inv) => ({
    name: inv.url.split("/")[1],
    price: inv.tag,
    quantity: 1,
    id: inv.url,
  }));

  // midtrans
  const checkoutPage = await createSnap({
    transactionDetail: {
      orderId: orderId,
      grossAmount: totalPrice,
    },
    customer: {
      name: user.name ?? "",
      email: session.email,
    },
    items: items,
  });

  if (!checkoutPage) return "Terjadi kesalahan pembayaran";

  // cancel old pending transaction
  try {
    await prismaServer.$transaction(async (trs) => {

      // get old transaction
      const olds = await trs.transactionPending.findMany({
        where: {
          status: 1,
          creator: session.id,
        }, 
        select: {
          orderId: true,
        }
      });

      // delete old transaction
      await trs.transactionPending.deleteMany({
        where: {
          creator: session.id,
        },
      });

      if (olds.length > 0) {
        for (const old of olds) {
          // cancel transaction on midtrans server
          await cancelSnap(old.orderId);
        }
      }
    });
  } catch {
    // do nothing
  }

  await prismaServer.$transaction(async (trs) => {
    // save invoice to pending
    const createdTransaction = await trs.transactionPending.create({
      select: {
        id: true,
      },
      data: {
        creator: session.id,
        url: checkoutPage,
        orderId: orderId,
      },
    });

    // add items
    await trs.itemPending.createMany({
      data: items.map((val) => ({
        name: val.name,
        price: val.price,
        url: val.id,
        transactionId: createdTransaction.id,
      }))
    });
  });

  revalidatePath("/checkout");
  revalidatePath("/transaction");
  revalidatePath("/invitation");

  if (checkoutPage) {
    redirect(checkoutPage);
  }
}