"use server";

import {prismaServer} from "@/helpers/db";

export async function getUnpaid(creator: string) {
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
      creator: creator,
      status: {
        lt: 20,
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