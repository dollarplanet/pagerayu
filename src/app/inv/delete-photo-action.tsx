"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {existsSync} from "fs";
import {unlink} from "fs/promises";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";

export default async function(src: string) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check creator
  const photo = await prismaServer.gallery.findFirstOrThrow({
    where: {
      src: src,
    },
    select: {
      path: true,
      invitation:{
        select: {
          creator: true,
          themeUrl: true,
        }
      }
    },
  });

  if(photo.invitation.creator !== session.id) return redirect("/raise/forbidden");

  try {
    // delete
    await prismaServer.$transaction(async (trs) => {
      await trs.gallery.deleteMany({
        where: {
          src: src,
        }
      });
  
      // check file exist
      const exist = existsSync(photo.path);
  
      // delete file if exist
      if (exist) {
        await unlink(photo.path);
      }
    });

  } catch {
    return "Gagal menghapus foto";
  }

  revalidatePath("/inv/" + photo.invitation.themeUrl);
}