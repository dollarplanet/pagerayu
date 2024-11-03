"use server";
import {mkdir, unlink, writeFile} from "fs/promises";
import path from "path";
import sizeOf from "image-size";
import {currentSession} from "@/helpers/current-session";
import {redirect} from "next/navigation";
import {prismaServer} from "@/helpers/db";
import {revalidatePath} from "next/cache";
import {existsSync} from "fs";
import {maxPhotoSize} from "@/helpers/utils";

export async function changeBridePhotoAction(formData: FormData, url: string, bride: "man" | "woman") {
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
          manPhoto: true,
          womanPhoto: true,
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

  // file save
  const arrayBuffer = await file.arrayBuffer();
  const dimension = sizeOf(new Uint8Array(arrayBuffer));
  const buffer = Buffer.from(arrayBuffer);
  const folderName = url.replace("/", "_");
  const fileName = `${folderName}/${dimension.width}x${dimension.height}_-${Date.now()}.webp`;

  const data = bride === "man" ? {
    manPhoto: fileName,
  } : {
    womanPhoto: fileName,
  };

  try {
    await prismaServer.$transaction(async (trs) => {
      await trs.detail.update({
        where: {
          invId: invitation.id,
        },
        data: data,
      });
      const oldSource = ((bride === "man" ? invitation.detail?.manPhoto : invitation.detail?.womanPhoto) ?? "");

      // delete old photo if possible
      if(oldSource) {
        const oldPath = path.join(process.env.PHOTO_PATH!, oldSource);
        if(existsSync(oldPath)) {
          await unlink(oldPath);
        }
      }

      try {
        await mkdir(`${process.env.PHOTO_PATH}/${url.replace("/", "_")}`);
      } catch {
        // do nothing
      }

      await writeFile(
        path.join(process.env.PHOTO_PATH!, fileName),
        Uint8Array.from(buffer),
      );
    });
  } catch(err: any) {
    // eslint-disable-next-line no-console
    console.error(err);
    return "Terjadi kesalahan, silahkan coba lagi.";
  }

  revalidatePath("/inv/" + url);
}