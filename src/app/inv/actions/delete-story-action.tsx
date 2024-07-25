"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {existsSync} from "fs";
import {unlink} from "fs/promises";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import path from "path";

export default async function(original: string) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check creator
  const story = await prismaServer.story.findFirstOrThrow({
    where: {
      src: original,
    },
    select: {
      invitation: {
        select: {
          creator: true,
          url: true,
        }
      }
    },
  });

  if(story.invitation.creator !== session.id) return redirect("/raise/forbidden");

  try {
    // delete
    await prismaServer.$transaction(async (trs) => {
      await trs.story.deleteMany({
        where: {
          src: original,
        }
      });

      const filePath = path.join(process.env.PHOTO_PATH!, original.replace(process.env.PHOTO_BASEURL!, ""));

      // check file exist
      const exist = existsSync(filePath);

      // delete file if exist
      if(exist) {
        await unlink(filePath);
      }
    });

  } catch {
    return "Gagal menghapus foto";
  }

  revalidatePath("/inv/" + story.invitation.url);
}