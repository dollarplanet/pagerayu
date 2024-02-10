import {prismaServer} from "@/helpers/db";

/**
 * Ambil seller dari voucher
 */
export default async function(id: number) {
  const res = await prismaServer.voucher_active.findFirstOrThrow({
    select: {
      seller: true,
    },
    where: {
      id: id,
    },
  });

  return res.seller;
}