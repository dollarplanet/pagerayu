"use server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { currentSession } from "@/helpers/current-session";
import { redirect } from "next/navigation";
import { prismaServer } from "@/helpers/db";
import { isForbidden } from "@/helpers/is-forbidden";
import { revalidatePath } from "next/cache";
import sharpCompress from "@/helpers/sharp-compress";

export async function updateProfileAction(formData: FormData, address: string, whatsapp: string, name: string, changeLogo: boolean) {
  // body check
  const file = formData.get("file") as File | null | undefined;
  if (changeLogo) {
    if (!file) {
      return "Harap pilih logo";
    }
  }

  if (!whatsapp) {
    return "Harap isi nomor whatsapp";
  }

  if (!address) {
    return "Harap isi alamat";
  }

  if (!name) {
    return "Harap isi nama";
  }

  // check session
  const session = await currentSession();

  if (!session || (await isForbidden(session.role, "PROFILE_UPDATE"))) {
    redirect("/raise/forbidden");
  }

  try {
    await prismaServer.$transaction(async (trs) => {
      const fileName = `logo/${session.id}_${Date.now()}.jpeg`;

      if (changeLogo && file) {
        // compress
        const arrayBuffer = await sharpCompress(await file.arrayBuffer());
        const buffer = Buffer.from(arrayBuffer);

        try {
          await mkdir(`${process.env.PHOTO_PATH}/logo`);
        } catch {
          // do nothing
        }

        await writeFile(
          path.join(process.env.PHOTO_PATH!, fileName),
          Int8Array.from(buffer),
        );
      }

      const data = changeLogo
        ? {
          logo: fileName,
          address: address,
          phoneNumber: whatsapp,
          name: name,
        }
        : {
          address: address,
          phoneNumber: whatsapp,
          name: name,
        };

      await trs.user.update({
        where: {
          id: session.id,
        },
        data: data,
      });

    });
  } catch (err: any) {
    // eslint-disable-next-line no-console
    console.error(err);
    return "Terjadi kesalahan, silahkan coba lagi.";
  }

  revalidatePath("/invitation", "layout");
  redirect("/invitation");
}