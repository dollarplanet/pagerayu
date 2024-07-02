"use server";

import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {redirect} from "next/navigation";

export async function getUserDataAction() {
  const session = await auth();

  if(!session?.user) {
    redirect("/raise/forbidden");
  }

  const userData = await prismaServer.user.findUniqueOrThrow({
    where: {
      email: session!.user!.email!,
    },
    select: {
      name: true,
      email: true,
      image: true,
      address: true,
      role: true,
      voucherActive: true,
      eventActive: {
        select: {
          challengeRemain: true,
        }
      },
    }
  });

  return userData;
}

export type GetUserDataAction = Awaited<ReturnType<typeof getUserDataAction>>;
