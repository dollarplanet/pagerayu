import {prismaServer} from "@/helpers/db";


/**
 * Ambil semua undangan dari creator
 */
export default async function(props: {creator: string, cursor: number, take: number, query?: string}) { 
  const search = props.query ? props.query.replace(/[^A-Za-z0-9 ]+/g,'').replace(/\s+/g,' | ') : undefined;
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
      },
      url: {
        search: search,
      },
      man: {
        search: search,
      },
      woman: {
        search: search,
      },
    },
    orderBy: [
      {
        status: "asc",
      },
      {
        createdAt: "desc",
      },
      {
        id: "asc",
      }
    ],
  });

  return data;
}