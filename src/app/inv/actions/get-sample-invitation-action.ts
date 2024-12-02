"use server";

import { prismaServer } from "@/helpers/db";
import { STATUS } from "@/helpers/status";

export async function getSampleInvitationAction(url: string) {
  const res = await prismaServer.invitationSample.findFirst({
    where: {
      url: url,
      status: {
        lte: STATUS.PAID,
      }
    },
    select: {
      trashedAt: true,
      creator: true,
      user: {
        select: {
          logo: true,
          address: true,
          name: true,
          role: true,
          phoneNumber: true,
        }
      },
      visitor: true,
      expiredAt: true,
      man: true,
      themeId: true,
      woman: true,
      greeting: true,
      detail: true,
      gift: {
        include: {
          payment: true,
        }
      },
      story: true,
      gallery: true,
      url: true,
    },
  });

  return res;
}
