"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {isForbidden} from "@/helpers/is-forbidden";
import {STATUS} from "@/helpers/status";
import dayjs from "dayjs";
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
        gt: dayjs().subtract(23, "days").toDate(),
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