"use server";

import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";

export async function getUnpaid(email: string) {
  const data = await prismaServer.invitation.findMany({
    select: {
      man: true,
      woman: true,
      id: true,
      url: true,
      tag: true,
      status: true,
    },
    where: {
      creator: (await prismaServer.user.findUniqueOrThrow({where: {email: email}, select: {id: true}})).id,
      status: {
        lte: STATUS.UNPAIDEXPIRED,
      }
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