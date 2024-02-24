import {prismaServer} from "@/helpers/db";

/**
 * Ubah status undangan menjadi dibuang
 */
export default async function(id: number) {
  await prismaServer.invitation.update({
    data: {
      status: 35,
      trashed_at: new Date(),
      updated_at: new Date(),
    },
    where: {
      id: id,
    },
  });
}