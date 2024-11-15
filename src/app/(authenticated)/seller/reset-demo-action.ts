"use server";

import { currentSession } from "@/helpers/current-session";
import { prismaServer } from "@/helpers/db";
import { isForbidden } from "@/helpers/is-forbidden";
import { redirect } from "next/navigation";

export async function resetDemoAction() {  
  // check admin access
  const session = await currentSession();

  if (!session) {
    redirect("/");
  }

  if (await isForbidden(session.role, "SELLER_ADD")) {
    redirect("/");
  }

  try {
    // change into seller
    await prismaServer.$transaction(async (trs) => {
      await trs.user.update({
        where: {
          id: 2,
        },
        data: {
          role: "SELLER",
        },
      });

      // delete transaction success
      await trs.transactionSuccess.deleteMany({
        where: {
          creator: 2,
        }
      });

      // delete transaction pending
      await trs.transactionPending.deleteMany({
        where: {
          creator: 2,
        }
      });

      // delete voucher disabled
      await trs.voucherDisable.deleteMany({
        where: {
          seller: 2,
        }
      });

      // delete event active
      await trs.eventActive.deleteMany({
        where: {
          seller: 2,
        }
      });

      // delete event disabled
      await trs.eventDisable.deleteMany({
        where: {
          seller: 2,
        }
      });

      // delete invitation
      await trs.invitation.deleteMany({
        where: {
          creator: 2,
        }
      });

      // add voucher active if not exist
      await trs.voucherActive.upsert({
        create: {
          seller: 2,
        },
        update: {},
        where: {
          seller: 2,
        },
      });

    });
  } catch {
    return "Terjadi kesalahan";
  }
}