import {prismaServer} from "@/helpers/db";

/**
 * Hapus payment berdasarkan id
 */
export default async function(id: number) {
  await prismaServer.invitationGift.delete({
    where: {
      id: id,
    }
  });
}