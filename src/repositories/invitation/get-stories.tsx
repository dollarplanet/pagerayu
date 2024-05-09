import {prismaServer} from "@/helpers/db";

/**
 * Ambil data story undangan berdasarkan id
 */
export default async function(id: number) {
  const res = await prismaServer.invitationStory.findMany({
    where: {
      invId: id,
    },
  });

  return res;
}