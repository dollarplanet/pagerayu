import {prismaServer} from "@/helpers/db";

/**
 * Mengambil data tidak lengkap (minimal) undangan berdasarkan id
 */
export default async function(id: number) {
  const res = await prismaServer.invitation.findFirst({
    where: {
      id: id
    },
  });

  return res;
}
