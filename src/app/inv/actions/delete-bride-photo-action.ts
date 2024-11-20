"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {existsSync} from "fs";
import {unlink} from "fs/promises";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import path from "path";

export async function deleteBridePhotoAction(url: string, bride: "man" | "woman") {
  console.log(url);
  console.log(bride);
  const session = await currentSession();
  if(!session || !["SELLER", "CONSUMER"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check creator
  const invitation = await prismaServer.invitation.findUniqueOrThrow({
    where: {
      url: url,
    },
    select: {
      id: true,
      creator: true,
      detail: {
        select: {
          manPhoto: true,
          womanPhoto: true,
        },
      }
    },
  });

  if(invitation.creator !== session.id) return redirect("/raise/forbidden");

  try {
    // delete
    await prismaServer.$transaction(async (trs) => {
      // update invitation
      const additional = (bride === "man") ? {manPhoto: null} : {womanPhoto: null};

      await trs.detail.update({
        where: {
          invId: invitation.id,
        },
        data: {
          ...additional,
          updatedAt: new Date(),
        },
      });

      const photoPath = (bride === "man") ? invitation.detail?.manPhoto : invitation.detail?.womanPhoto;

      if(photoPath && (photoPath !== null)) {
        const filePath = path.join(process.env.PHOTO_PATH!, photoPath);

        // check file exist
        const exist = existsSync(filePath);

        // delete file if exist
        if(exist) {
          await unlink(filePath);
        }
      }
      console.log("done");
    });

  } catch(err: any) {
    // eslint-disable-next-line no-console
    console.error(err);
    return "Gagal menghapus foto";
  }

  revalidatePath("/inv/" + url);
}