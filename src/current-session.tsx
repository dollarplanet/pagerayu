"use server";

import {auth} from "./auth-config";
import {prismaServer} from "./helpers/db";

export default async function() {
  const session = await auth();
  const serverUser = await prismaServer.user.findUnique({
    select: {
      role: true,
      email: true,
      id: true,
    },
    where: {
      email: session?.user?.email ?? "",
    },
  });

  return serverUser;
}