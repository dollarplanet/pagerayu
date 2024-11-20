"use server";

import {prismaServer} from "@/helpers/db";
import {revalidatePath} from "next/cache";

export async function deleteGreetingAction(id: number, password: string, url: string) {
  if (url.split("/")[1].toLowerCase() === "sample") {
    return "Akses ditolak";
  }

  // get greeting
  const greeting = await prismaServer.greeting.findFirst({
    where: {
      id,
    },
    select: {
      invitation: {
        select: {
          password: true,
        },
      },
    },
  });

  if (!greeting) {
    return "Tidak ditemukan";
  }

  // check password
  if(greeting.invitation.password !== password) {
    return "Password salah";
  }

  // delete greeting
  await prismaServer.greeting.delete({
    where: {
      id,
    },
  });

  revalidatePath("/inv/" + url);
}