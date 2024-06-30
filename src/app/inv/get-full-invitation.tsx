import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";

export async function getFullInvitation(url: string) {
  return await prismaServer.invitation.findFirstOrThrow({
    where: {
      url: url,
      status: {
        lte: STATUS.PAID,
      }
    },
    select: {
      creator: true,
      expiredAt: true,
      man: true,
      themeId: true,
      woman: true,
      invitationGreeting: true,
      invitationDetail: true,
      invitationGift: true,
      invitationStory: true,
    },
  });
}

export type FullInvitation = Awaited<ReturnType<typeof getFullInvitation>>;
