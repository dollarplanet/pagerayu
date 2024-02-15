import {prismaServer} from "@/helpers/db";

/**
 * Ambil creator dari story
 */
export default async function(id: number) {
  const res = await prismaServer.invitation_story.findFirstOrThrow({
    select: {
      invitation: {
        select: {
          creator: true,
          status: true,
        }
      }
    },
    where: {
      id: id
    },
  });

  return res.invitation;
}
