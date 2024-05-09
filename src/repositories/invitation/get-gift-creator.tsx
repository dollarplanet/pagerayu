import {prismaServer} from "@/helpers/db";

/**
 * Ambil creator dari payment
 */
export default async function(id: number) {
  const res = await prismaServer.invitationGift.findFirstOrThrow({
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
