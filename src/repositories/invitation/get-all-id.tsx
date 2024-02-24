import {prismaServer} from "@/helpers/db";

/**
 * Ambil semua id undangan
 */
export default async function() {
  const res = await prismaServer.invitation.findMany({
    select: {
      id: true,
    },
  });

  return res.map((val) => val.id);
}