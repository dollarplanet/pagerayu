"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {existsSync} from "fs";
import {unlink} from "fs/promises";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import path from "path";

export async function deleteCoverAction(url: string) {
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
          cover: true,
        },
      }
    },
  });

  if(invitation.creator !== session.id) return redirect("/raise/forbidden");

  try {
    // delete
    await prismaServer.$transaction(async (trs) => {
      // update invitation
      await trs.detail.update({
        where: {
          invId: invitation.id,
        },
        data: {
          cover: null,
          updatedAt: new Date(),
        },
      });

      if(invitation.detail?.cover && (invitation.detail?.cover !== null)) {
        const filePath = path.join(process.env.PHOTO_PATH!, invitation.detail?.cover);

        // check file exist
        const exist = existsSync(filePath);

        // delete file if exist
        if(exist) {
          await unlink(filePath);
        }
      }
    });

  } catch(err: any) {
    // eslint-disable-next-line no-console
    console.error(err);
    return "Gagal menghapus foto";
  }

  revalidatePath("/inv/" + url);
}