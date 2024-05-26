import {prismaServer} from "@/helpers/db";

export async function getFullInvitation(url: string) {
  return await prismaServer.invitation.findFirst({
    where: {
      url: url,
      status: {
        lt: 30,
      }
    },
    select: {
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
