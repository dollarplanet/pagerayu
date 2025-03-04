"use server";

import {auth} from "./auth-config";
import {prismaServer} from "./db";

export async function rawSession() {  
  const raw = await auth();
  const serverUser = await prismaServer.user.findUnique({
    select: {
      role: true,
      email: true,
      id: true,
    },
    where: {
      email: raw?.user?.email ?? "",
    },
  });

  return {serverUser, raw};
}

export async function currentSession() {
  const {serverUser} = await rawSession();

  return serverUser;
}