import {prismaServer} from "@/helpers/db";

/**
 * Hapus story berdasarkan id
 */
export default async function(id: number) {
  await prismaServer.invitationStory.delete({
    where: {
      id: id,
    }
  });
}