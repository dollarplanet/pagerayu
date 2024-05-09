import {prismaServer} from "@/helpers/db";

/**
 * Mendapatkan data pengguna berdasarkan ID
 * @param id - ID pengguna
 * @returns Data pengguna yang ditemukan
 */

export default async function(email: string) {
  const res = await prismaServer.user.findUniqueOrThrow({
    where: {
      email: email
    },
  });

  return res;
}
