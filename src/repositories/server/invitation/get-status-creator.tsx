import {prismaServer} from "@/helpers/db";

export default async function(id: number) {
  const res = await prismaServer.invitation.findFirst({
    select: {
      creator: true,
      status: true,
    },
    where: {
      id: id
    },
  });

  return res;
}
