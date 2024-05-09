import {prismaServer} from "@/helpers/db";

/**
 * Update undangan yang sudah di invoice
 */
export default async function(urls: string[]) {
  for(const url of urls) {
    const expiredAt = (await prismaServer.invitation.findFirstOrThrow({
      select: {
        expiredAt: true,
      },
      where: {
        url: url,
      }
    })).expiredAt;

    await prismaServer.invitation.update({
      data: {
        status: (expiredAt.getTime() < (new Date).getTime()) ? 10 : 1,
      },
      where: {
        url: url,
      }
    });
  }
}