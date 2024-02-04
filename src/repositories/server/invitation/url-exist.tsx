import {prismaServer} from "@/helpers/db";

export default async function(url: string) {
  const res = await prismaServer.invitation.count({
    where: {
      url: url,
    }
  });

  return res > 0;
}