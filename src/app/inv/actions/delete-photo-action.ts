"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {existsSync} from "fs";
import {unlink} from "fs/promises";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import path from "path";

export async function deletePhotoAction(id: number) {
  const session = await currentSession();
  if(!session || !["SELLER", "CONSUMER"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check creator
  const photo = await prismaServer.gallery.findFirstOrThrow({
    where: {
      id: id,
    },
    select: {
      src: true,
      invitation: {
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
          id: id,
        }
      });

      const filePath = path.join(process.env.PHOTO_PATH!, photo.src);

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

  revalidatePath("/inv/" + photo.invitation.url);
}