"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {existsSync} from "fs";
import {unlink} from "fs/promises";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import path from "path";

export default async function(src: string) {
  const session = await currentSession();
  if(!session || !["SELLER", "CONSUMER"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check creator
  const photo = await prismaServer.gallery.findFirstOrThrow({
    where: {
      src: src,
    },
    select: {
      invitation:{
        select: {
          creator: true,
          url: true,
          galleryOn: true,
        }
      }
    },
  });

  if(!photo.invitation.galleryOn) return redirect("/raise/forbidden");
  if(photo.invitation.creator !== session.id) return redirect("/raise/forbidden");

  try {
    // delete
    await prismaServer.$transaction(async (trs) => {
      await trs.gallery.deleteMany({
        where: {
          src: src,
        }
      });
      
      const filePath = path.join(process.env.PHOTO_PATH!, src.replace(process.env.PHOTO_BASEURL!, ""));
  
      // check file exist
      const exist = existsSync(filePath);
  
      // delete file if exist
      if (exist) {
        await unlink(filePath);
      }
    });

  } catch {
    return "Gagal menghapus foto";
  }

  revalidatePath("/inv/" + photo.invitation.url);
}