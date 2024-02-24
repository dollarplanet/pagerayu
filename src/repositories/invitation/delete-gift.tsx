import {prismaServer} from "@/helpers/db";

/**
 * Hapus payment berdasarkan id
 */
export default async function(id: bigint) {
  await prismaServer.invitation_gift.delete({
    where: {
      id: id,
    }
  });
}