import {prismaServer} from "@/helpers/db";


/**
 * Ambil semua undangan yang belum dibayar dari creator
 */
export default async function(creator: string) {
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
        created_at: "desc",
      }
    ],
  });

  return data;
}