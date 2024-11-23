"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {isForbidden} from "@/helpers/is-forbidden";
import {STATUS} from "@/helpers/status";
import {revalidatePath} from "next/cache";
import { redirect } from "next/navigation";

export async function restoreAction(url: string) {
  const session = await currentSession();

  if(!session) {
    throw new Error();
  }

  if (await isForbidden(session.role, "TRASH_RESTORE")) {
    redirect("/raise/forbidden");
  }

  await prismaServer.invitation.update({
    where: {
      url: url,
      status: {
        lte: STATUS.PAID,
      }
    },
    data: {
      trashedAt: null,
      updatedAt: new Date(),
    },
  });

  revalidatePath("/trash");
  revalidatePath("/invitation");
  revalidatePath("/checkout");
}