"use server";

import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";

export default async function action(url: string) {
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
      greeting: true,
      detail: true,
      gift: {
        select: {
          id: true,
          payment: true,
          accountName: true,
          accountNumber: true,
        }
      },
      story: true,
      gallery: true,
      themeUrl: true,
      url: true,
    },
  });
}

export type FullInvitation = Awaited<ReturnType<typeof action>>;
