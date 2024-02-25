import {prismaServer} from "@/helpers/db";


/**
 * Hitung undangan yang belum dibayar berdasarkan creator
 */
export default async function(creator: string) { 
  const data = await prismaServer.invitation.count({
    where: {
      creator: creator,
      status: {
        lt: 15,
      }
    },
  });

  return data;
}