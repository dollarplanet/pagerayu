import {prismaServer} from "@/helpers/db";

/**
 * Ambil semua id invoice pending dari creator
 */
export default async function(creator: string) {
  const res = await prismaServer.invoicePending.findMany({
    select: {
      invoiceId: true
    },
    where: {
      creator: creator,
    }
  });

  return res;
}