import {prismaServer} from "@/helpers/db";

/**
 * Ambil data detail undangan berdasarkan id
 */
export default async function(id: number) {
  const res = await prismaServer.invitation_detail.findFirstOrThrow({
    include: {
      invitation: {
        select: {
          man: true,
          woman: true,
          url: true,
        }
      },
    },
    where: {
      inv_id: id,
    },
  });

  return res;
}