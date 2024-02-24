import {prismaServer} from "@/helpers/db";

/**
 * Ambil semua id invoice pending dari creator
 */
export default async function(creator: string) {
  const res = await prismaServer.invoice_pending.findMany({
    select: {
      invoice_id: true
    },
    where: {
      creator: creator,
    }
  });

  return res;
}