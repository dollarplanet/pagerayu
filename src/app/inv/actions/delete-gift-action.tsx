"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";

export default async function(id: number) {
  // check session
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // get data
  const gift = await prismaServer.gift.findUniqueOrThrow({
    where: {
      id: id,
    },
    select: {
      invId: true,
    }
  });

  // check invitation
  const invitation = await prismaServer.invitation.findUniqueOrThrow({
    where: {
      id: gift.invId,
    },
    select: {
      status: true,
      trashedAt: true,
      creator: true,
      themeUrl: true,
    }
  });

  // check creator
  if(invitation.creator !== session.id) return redirect("/raise/forbidden");

  // validate status
  if((invitation.status >= STATUS.PAIDEXPIRED) || invitation.trashedAt) return "Undangan tidak aktif";

  await prismaServer.gift.delete({
    where: {
      id: id,
    }
  });

  revalidatePath(`/inv/${invitation.themeUrl}`);
}