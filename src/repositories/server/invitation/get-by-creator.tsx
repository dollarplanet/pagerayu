import {prismaServer} from "@/helpers/db";


/**
 * Ambil semua undangan dari creator
 */
export default async function(creator: string, cursor: number) { 
  const data = await prismaServer.invitation.findMany({
    take: 10,
    cursor: cursor > 0 ? {
      id: cursor,
    } : undefined,
    skip: cursor === 0 ? 0 : 1,
    where: {
      creator: creator
    },
    orderBy: [
      {
        status: "asc",
      },
      {
        created_at: "desc",
      },
      {
        id: "asc",
      }
    ],
  });

  return data;
}