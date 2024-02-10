import {prismaServer} from "@/helpers/db";

/**
 * Ambil data user berdasarkan id
 */
export default async function(id: string) {
  const res = await prismaServer.user.findUniqueOrThrow({
    where: {
      id: id
    },
  });

  return res;
}
