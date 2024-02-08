import {prismaServer} from "@/helpers/db";

export default async function(id: number) {
  const res = await prismaServer.invitation.findFirstOrThrow({
    include: {
      theme: true,
      invitation_detail: {
        include: {
          invitation_gift: true,
          invitation_story: true,
        }
      }
    },
    where: {
      id: id
    },
  });

  return res;
}