import {prismaServer} from "@/helpers/db";

/**
 * Ambil data lengkap undangan berdasarkan url
 */
export default async function(url: string) {
  const res = await prismaServer.invitation.findFirstOrThrow({
    include: {
      invitationGift: true,
      invitationStory: true,
      invitationDetail: true,
    },
    where: {
      url: url,
    },
  });

  return res;
}