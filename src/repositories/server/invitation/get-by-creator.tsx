import {prismaServer} from "@/helpers/db";

export default async function(creator: string) {
  const res = await prismaServer.invitation.findMany({
    where: {
      creator: creator
    },
  });

  return res;
}