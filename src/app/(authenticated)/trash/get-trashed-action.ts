"use server";
import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {isForbidden} from "@/helpers/is-forbidden";
import {STATUS} from "@/helpers/status";
import { redirect } from "next/navigation";

export async function getTrashedAction() {

  // check caller access
  const session = await currentSession();

  if(!session) {
    throw new Error();
  }

  if (await isForbidden(session.role, "TRASH_VIEW")) {
    redirect("/raise/forbidden");
  }

  const data = await prismaServer.invitation.findMany({
    select: {
      man: true,
      woman: true,
      id: true,
      url: true,
      status: true,
      trashedAt: true,
      expiredAt: true,
    },
    where: {
      creator: (await prismaServer.user.findUniqueOrThrow({where: {email: session.email}, select: {id: true}})).id,
      trashedAt: {not: null},
      status: {lte: STATUS.PAID},
    },
    orderBy: [
      {
        trashedAt: "desc",
      },
    ],
  });

  return data;
}