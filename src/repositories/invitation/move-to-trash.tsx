import {prismaServer} from "@/helpers/db";

/**
 * Ubah status undangan menjadi dibuang
 */
export default async function(id: number) {
  await prismaServer.invitation.update({
    data: {
      status: 35,
      trashedAt: new Date(),
      updatedAt: new Date(),
    },
    where: {
      id: id,
    },
  });
}