import {prismaServer} from "@/helpers/db";

/**
 * Update undangan yang sudah di invoice
 */
export default async function(ids: number[]) {
  for(const id of ids) {
    await prismaServer.invitation.update({
      data: {
        status: 15,
      },
      where: {
        id: id,
      }
    });
  }
}