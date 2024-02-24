import {prismaServer} from "@/helpers/db";

/**
 * Ambil data story undangan berdasarkan id
 */
export default async function(id: number) {
  const res = await prismaServer.invitation_story.findMany({
    where: {
      inv_id: id,
    },
  });

  return res;
}