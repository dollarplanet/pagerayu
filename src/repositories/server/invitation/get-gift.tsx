import {prismaServer} from "@/helpers/db";

/**
 * Ambil data gift undangan berdasarkan id
 */
export default async function(id: number) {
  const res = await prismaServer.invitation_gift.findMany({
    include: {
      payment: true,
    },
    where: {
      inv_id: id,
    },
  });

  return res;
}