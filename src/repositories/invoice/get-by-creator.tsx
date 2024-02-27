import {prismaServer} from "@/helpers/db";

/**
 * Ambil semua invoice success dan pending dari creator
 */
export default async function(props: {creator: string, cursor: number, take: number}) {
  const suc = await prismaServer.invoice_success.findMany({
    take: props.take,
    cursor: props.cursor > 0 ? {
      id: props.cursor,
    } : undefined,
    skip: props.cursor === 0 ? 0 : 1,
    where: {
      creator: props.creator,
    },
    orderBy: [
      {
        created_at: "desc",
      },
      {
        id: "asc",
      }
    ],
  });
  const pen = await prismaServer.invoice_pending.findMany({
    where: {
      creator: props.creator,
    }
  });

  return {
    success: suc,
    pending: pen,
  };
}