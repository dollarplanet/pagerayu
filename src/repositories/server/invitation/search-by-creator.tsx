import {prismaServer} from "@/helpers/db";


/**
 * Cari undangan dari creator
 */
export default async function(props: {creator: string, take: number, query: string}) { 
  const search = props.query.replace(/\s+/g,' | ');
  const data = await prismaServer.invitation.findMany({
    take: props.take,
    where: {
      creator: props.creator,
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
        created_at: "desc",
      },
      {
        id: "asc",
      }
    ],
  });

  return data;
}