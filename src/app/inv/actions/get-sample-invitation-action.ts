"use server";

import { prismaServer } from "@/helpers/db";
import { STATUS } from "@/helpers/status";
import { detail, gallery, gift, greeting, payment, story } from "@prisma/client";

export type FullInvitation = {
  creator: number | null;
  expiredAt: Date;
  trashedAt?: Date | null;
  man: string | null;
  themeId: number;
  woman: string | null;
  greeting: greeting[];
  detail: detail | null;
  gift: ({
    payment: payment,
  } & gift)[];
  story: story[];
  gallery: gallery[];
  url: string;
  visitor?: number;
};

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
