"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {existsSync} from "fs";
import {unlink} from "fs/promises";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import path from "path";

export async function deleteStoryAction(id: number) {
  const session = await currentSession();
  if(!session || !["SELLER", "CONSUMER"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check creator
  const story = await prismaServer.story.findFirstOrThrow({
    where: {
      id: id,
    },
    select: {
      src: true,
      invitation: {
        select: {
          creator: true,
          url: true,
          storyOn: true,
        }
      }
    },
  });

  if(!story.invitation.storyOn) return redirect("/raise/forbidden");
  if(story.invitation.creator !== session.id) return redirect("/raise/forbidden");

  try {
    // delete
    await prismaServer.$transaction(async (trs) => {
      await trs.story.deleteMany({
        where: {
          id: id,
        }
      });

      const filePath = path.join(process.env.PHOTO_PATH!, story.src);

      // check file exist
      const exist = existsSync(filePath);

      // delete file if exist
      if(exist) {
        await unlink(filePath);
      }
    });

  } catch(err: any) {
    // eslint-disable-next-line no-console
    console.error(err);
    return "Gagal menghapus foto";
  }

  revalidatePath("/inv/" + story.invitation.url);
}