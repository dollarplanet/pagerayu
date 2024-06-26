"use server";
import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";

export async function getUnpaid(session: Awaited<ReturnType<typeof currentSession>>) {
  // check caller access  
  if(!session) {
    session = await currentSession();
  }
  if(!session || !["seller", "consumer"].includes(session.role)) {
    throw new Error();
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
        lte: STATUS.UNPAIDEXPIRED,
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