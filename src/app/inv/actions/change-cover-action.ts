"use server";
import {mkdir, unlink, writeFile} from "fs/promises";
import path from "path";
import sizeOf from "image-size";
import {currentSession} from "@/helpers/current-session";
import {redirect} from "next/navigation";
import {prismaServer} from "@/helpers/db";
import {revalidatePath} from "next/cache";
import {maxPhotoSize} from "@/helpers/utils";
import {existsSync} from "fs";
import sharpCompress from "../helpers/sharp-compress";

export async function changeCoverAction(formData: FormData, url: string) {
  // check session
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

  // file check
  const file = formData.get("file") as File | null | undefined;

  if(!file) {
    return "Harap pilih foto";
  }

  if(file.size > maxPhotoSize) {
    return "Ukuran foto terlalu besar, maksimal 500KB setelah kompresi.";
  }
  
  // compress
  const arrayBuffer = await sharpCompress(await file.arrayBuffer());

  // file save
  const dimension = sizeOf(new Uint8Array(arrayBuffer));
  const buffer = Buffer.from(arrayBuffer);
  const folderName = url.replace("/", "_");
  const fileName = `${folderName}/cover_${dimension.width}x${dimension.height}_${Date.now()}.jpeg`;

  try {
    await prismaServer.$transaction(async (trs) => {
      await trs.detail.update({
        where: {
          invId: invitation.id,
        },
        data: {
          cover: fileName,
        },
      });

      // create folder
      try {
        await mkdir(`${process.env.PHOTO_PATH}/${url.replace("/", "_")}`);
      } catch {
        // do nothing
      }

      // save image
      await writeFile(
        path.join(process.env.PHOTO_PATH!, fileName),
        Uint8Array.from(buffer),
      );

      // delete old cover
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
    return "Terjadi kesalahan, silahkan coba lagi.";
  }

  revalidatePath("/inv/" + url);
}