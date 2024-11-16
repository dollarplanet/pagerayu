"use server";
import {writeFile, mkdir} from "fs/promises";
import path from "path";
import sizeOf from "image-size";
import {currentSession} from "@/helpers/current-session";
import {redirect} from "next/navigation";
import {prismaServer} from "@/helpers/db";
import {revalidatePath} from "next/cache";
import {maxPhotoSize} from "@/helpers/utils";
import sharpCompress from "../helpers/sharp-compress";

export async function addStoryAction(formData: FormData, url: string, description: string) {
  // body check
  const file = formData.get("file") as File | null | undefined;

  if(!file) {
    return "Harap pilih foto";
  }

  if(!description) {
    return "Harap isi deskripsi";
  }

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
      url: true,
      storyOn: true,
    },
  });

  if(!invitation.storyOn) return redirect("/raise/forbidden");
  if(invitation.creator !== session.id) return redirect("/raise/forbidden");

  if(file.size > maxPhotoSize) {
    return "Ukuran foto terlalu besar, maksimal 500KB setelah kompresi.";
  }

  // compress
  const arrayBuffer = await sharpCompress(await file.arrayBuffer());

  // file save
  const dimension = sizeOf(new Uint8Array(arrayBuffer));
  const buffer = Buffer.from(arrayBuffer);
  const folderName = url.replace("/", "_");
  const fileName = `${folderName}/story_${dimension.width}x${dimension.height}_${Date.now()}.jpeg`;

  try {
    await prismaServer.$transaction(async (trs) => {
      // count existing
      const count = await trs.story.count({
        where: {
          invId: invitation.id,
        }
      });

      // max photo 10
      if(count >= 10) {
        throw new Error("MAX");
      }

      await trs.story.create({
        data: {
          invId: invitation.id,
          src: fileName,
          width: dimension.width!,
          height: dimension.height!,
          description: description,
        },
      });

      try {
        await mkdir(`${process.env.PHOTO_PATH}/${url.replace("/", "_")}`);
      } catch {
        // do nothing
      }

      await writeFile(
        path.join(process.env.PHOTO_PATH!, fileName),
        Int8Array.from(buffer),
      );
    });
  } catch(err: any) {
    // eslint-disable-next-line no-console
    console.error(err);
    if(err.message === "MAX") {
      return "Maksimal 10 story per undangan";
    } else {
      return "Terjadi kesalahan, silahkan coba lagi.";
    }
  }

  revalidatePath("/inv/" + invitation.url);
}