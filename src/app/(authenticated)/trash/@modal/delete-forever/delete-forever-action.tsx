"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";

export default async function(url: string) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  await prismaServer.invitation.delete({
    where: {
      url: url,
      trashedAt: {
        not: null,
      },
    },
  });

  revalidatePath("/trash");
}