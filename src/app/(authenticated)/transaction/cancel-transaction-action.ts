"use server";

import { currentSession } from "@/helpers/current-session";
import { prismaServer } from "@/helpers/db";
import { isForbidden } from "@/helpers/is-forbidden";
import { cancelSnap } from "@/helpers/midtrans";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function cancelTransactionAction() {
  // check caller access
  const session = await currentSession();

  if (!session) {
    throw new Error();
  }

  if (await isForbidden(session.role, "TRANSACTION_CANCEL")) {
    redirect("/raise/forbidden");
  }

  try {
    // cancelation process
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

      if (olds.length > 0) {
        for (const old of olds) {
          // cancel transaction on midtrans server
          await cancelSnap(old.orderId);
        }
      }

      // delete old transaction
      await trs.transactionPending.deleteMany({
        where: {
          creator: session.id,
          status: 0,
        },
      });
    });
  } catch {
    return "Terjadi kesalahan";
  }  

  revalidatePath("/transaction");
  revalidatePath("/checkout");
  revalidatePath("/invitation");
}