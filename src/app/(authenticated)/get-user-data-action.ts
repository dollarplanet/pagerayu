"use server";

import {auth} from "@/helpers/auth-config";
import {prismaServer} from "@/helpers/db";

export async function getUserDataAction() {
  const session = await auth();

  if(!session?.user) {
    return undefined;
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
