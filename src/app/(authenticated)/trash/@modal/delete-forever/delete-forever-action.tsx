"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import {rm} from "fs/promises";
import path from "path";

export default async function(url: string) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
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