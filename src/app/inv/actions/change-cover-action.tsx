"use server";
import { writeFile } from "fs/promises";
import path from "path";
import sizeOf from "image-size";
import currentSession from "@/current-session";
import {redirect} from "next/navigation";
import {prismaServer} from "@/helpers/db";
import {revalidatePath} from "next/cache";
import {maxPhotoSize} from "@/helpers/utils";

export default async function(formData: FormData, url: string) {
  // check session
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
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
      themeUrl: true,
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
  const fileName = `${url}_-${dimension.width}x${dimension.height}_-${Date.now()}.webp`;

  try {
    await prismaServer.$transaction(async (trs) => {
      const filePath = path.join(process.env.PHOTO_PATH!, fileName);

      await trs.detail.update({
        where: {
          invId: invitation.id,
        },
        data: {
          cover: process.env.PHOTO_BASEURL + fileName,
        },
      });

      await writeFile(
        filePath,
        buffer
      );
    });
  } catch(err: any) {
    return "Terjadi kesalahan, silahkan coba lagi.";
  }

  revalidatePath("/inv/" + invitation.themeUrl);
}