"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import dayjs from "dayjs";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";

export async function deleteGiftAction(id: number) {
  // check session
  const session = await currentSession();
  if(!session || !["SELLER", "CONSUMER"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // get data
  const gift = await prismaServer.gift.findUnique({
    where: {
      id: id,
    },
    select: {
      invId: true,
    }
  });

  if(!gift) return "Tidak ditemukan";

  // check invitation
  const invitation = await prismaServer.invitation.findUnique({
    where: {
      id: gift.invId,
    },
    select: {
      status: true,
      trashedAt: true,
      creator: true,
      url: true,
      expiredAt: true,
    }
  });

  if (!invitation) return "Undangan tidak ditemukan";

  // check creator
  if(invitation.creator !== session.id) return redirect("/raise/forbidden");

  // validate status
  if(((invitation.status === STATUS.PAID) && dayjs().isAfter(invitation.expiredAt)) || invitation.trashedAt) return "Undangan tidak aktif";

  await prismaServer.gift.delete({
    where: {
      id: id,
    }
  });

  revalidatePath(`/inv/${invitation.url}`);
}