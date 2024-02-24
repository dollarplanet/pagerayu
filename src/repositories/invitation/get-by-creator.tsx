import {prismaServer} from "@/helpers/db";


/**
 * Ambil semua undangan dari creator
 */
export default async function(props: {creator: string, cursor: number, take: number}) { 
  const data = await prismaServer.invitation.findMany({
    take: props.take,
    cursor: props.cursor > 0 ? {
      id: props.cursor,
    } : undefined,
    skip: props.cursor === 0 ? 0 : 1,
    where: {
      creator: props.creator,
      status: {
        lt: 30,
      }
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