"use server";

import { currentSession } from "@/helpers/current-session";
import { prismaServer } from "@/helpers/db";
import { isForbidden } from "@/helpers/is-forbidden";
import { cancelSnap } from "@/helpers/midtrans";
import { STATUS } from "@/helpers/status";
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
          items: true,
        }
      });

      if (olds.length > 0) {
        for (const old of olds) {
          // update invitation status
          await trs.invitation.updateMany({
            where: {
              url: {
                in: (old.items ?? []).map((item) => item.url),
              },
            },
            data: {
              status: STATUS.UNPAID,
            },
          });

          // cancel transaction on midtrans server
          await cancelSnap(old.orderId);
        }
      }

      // delete invoice from pending table
      await trs.transactionPending.deleteMany({
        where: {
          creator: session.id,
        }
      });
    });
  } catch (error) {
    return "Terjadi kesalahan";
  }

  revalidatePath("/transaction");
  revalidatePath("/checkout");
  revalidatePath("/invitation");
}