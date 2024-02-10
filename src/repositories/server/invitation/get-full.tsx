import {prismaServer} from "@/helpers/db";

/**
 * Ambil data lengkap undangan berdasarkan url
 */
export default async function(url: string) {
  const res = await prismaServer.invitation.findFirstOrThrow({
    include: {
      invitation_detail: {
        include: {
          invitation_gift: true,
          invitation_story: true,
        }
      }
    },
    where: {
      url: url,
    },
  });

  return res;
}