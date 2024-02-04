import {prismaServer} from "@/helpers/db";

export default async function(id: number) {
  const res = await prismaServer.invitation.findFirstOrThrow({
    select: {
      status: true,
      url: true,
      man: true,
      woman: true,
      expired_at: true,
      creator: true,
    },
    where: {
      id: id
    },
  });

  return res;
}