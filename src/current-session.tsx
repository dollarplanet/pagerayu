"use server";

import {auth} from "./auth-config";
import {prismaServer} from "./helpers/db";

export default async function() {
  const session = await auth();
  const user = await prismaServer.user.findFirstOrThrow({
    select: {
      role: true,
    },
    where: {
      email: session?.user?.email ?? "",
    },
  });

  return {
    role: user.role,
    user: session?.user ?? {},
  };
}