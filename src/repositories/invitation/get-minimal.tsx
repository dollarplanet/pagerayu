import {prismaServer} from "@/helpers/db";

/**
 * Mengambil data tidak lengkap (minimal) undangan berdasarkan id
 */
export default async function(id: bigint) {
  const res = await prismaServer.invitation.findFirstOrThrow({
    where: {
      id: id
    },
  });

  return res;
}
