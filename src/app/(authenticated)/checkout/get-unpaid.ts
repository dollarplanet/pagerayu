"use server";
import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {isForbidden} from "@/helpers/is-forbidden";
import {STATUS} from "@/helpers/status";
import {redirect} from "next/navigation";

export async function getUnpaid() {
  // check caller access  
  const session = await currentSession();

  if(!session) {
    redirect("/");
  }

  if (await isForbidden(session.role, "CHECKOUT_VIEW")) {
    redirect("/raise/forbidden");
  }

  const data = await prismaServer.invitation.findMany({
    select: {
      man: true,
      woman: true,
      id: true,
      url: true,
      tag: true,
      status: true,
      expiredAt: true,
    },
    where: {
      creator: (await prismaServer.user.findUniqueOrThrow({where: {email: session.email}, select: {id: true}})).id,
      status: {
        lt: STATUS.PAID,
        gte: STATUS.UNPAID,
      },
      trashedAt: null,
    },
    orderBy: [
      {
        status: "asc",
      },
      {
        createdAt: "desc",
      }
    ],
  });

  return data;
}

export type GetUnpaid = Awaited<ReturnType<typeof getUnpaid>>;