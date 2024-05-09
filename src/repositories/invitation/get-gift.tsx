import {prismaServer} from "@/helpers/db";

/**
 * Ambil data gift undangan berdasarkan id
 */
export default async function(id: number) {
  const res = await prismaServer.invitationGift.findMany({
    include: {
      payment: true,
    },
    where: {
      invId: id,
    },
  });

  return res;
}