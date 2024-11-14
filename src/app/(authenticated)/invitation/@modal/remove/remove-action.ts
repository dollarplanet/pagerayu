"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {isForbidden} from "@/helpers/is-forbidden";
import {STATUS} from "@/helpers/status";
import {oneDay} from "@/helpers/utils";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";

export async function removeAction(url: string) {
  const session = await currentSession();
  if(!session || (await isForbidden(session.role, "INVITATION_DELETE"))) {
    redirect("/raise/forbidden");
  }

  await prismaServer.invitation.update({
    where: {
      url: url,
      status: {
        lte: STATUS.PAID,
        not: STATUS.WAITPAYMENT,
      },
      expiredAt: {
        gt: new Date((new Date()).getTime() - (oneDay * 23)),
      },
    },
    data: {
      trashedAt: new Date(),
      updatedAt: new Date(),
    },
  });

  revalidatePath("/invitation");
  revalidatePath("/trash");
}