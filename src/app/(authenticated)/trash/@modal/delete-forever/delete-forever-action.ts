"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {revalidatePath} from "next/cache";
import {rm} from "fs/promises";
import path from "path";
import {isForbidden} from "@/helpers/is-forbidden";
import { redirect } from "next/navigation";

export async function deleteForeverAction(url: string) {
  const session = await currentSession();

  if(!session) {
    throw new Error();
  }

  if (await isForbidden(session.role, "TRASH_DELETE")) {
    redirect("/raise/forbidden");
  }

  await prismaServer.$transaction(async (trs) => {
    await trs.invitation.delete({
      where: {
        url: url,
        trashedAt: {
          not: null,
        },
      },
    });

    // delete images
    await rm(path.join(process.env.PHOTO_PATH!, url.replace("/", "_")), {recursive: true, force: true});
  });

  revalidatePath("/trash");
}