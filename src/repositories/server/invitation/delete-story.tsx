import {prismaServer} from "@/helpers/db";

/**
 * Hapus story berdasarkan id
 */
export default async function(id: bigint) {
  await prismaServer.invitation_story.delete({
    where: {
      id: id,
    }
  });
}