import {prismaServer} from "@/helpers/db";

/**
 * Update undangan yang sudah di invoice
 */
export default async function(urls: string[]) {
  for(const url of urls) {
    const expired_at = (await prismaServer.invitation.findFirstOrThrow({
      select: {
        expired_at: true,
      },
      where: {
        url: url,
      }
    })).expired_at;

    await prismaServer.invitation.update({
      data: {
        status: (expired_at.getTime() < (new Date).getTime()) ? 10 : 1,
      },
      where: {
        url: url,
      }
    });
  }
}