import {prismaServer} from "@/helpers/db";

/**
 * Cek apakah creator sudah memiliki undangan
 */
export default async function(creator: string) {
  const res = await prismaServer.invitation.count({
    where: {
      creator: creator,
    },
    take: 1,
  });

  return res === 0;
}
