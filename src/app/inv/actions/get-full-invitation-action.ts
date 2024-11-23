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

export async function getFullInvitationAction(url: string, edit: boolean) {
  let temp = undefined as FullInvitation | undefined;

  try {
    await prismaServer.$transaction(async (trs) => {
      const res = await trs.invitation.findFirstOrThrow({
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

      if (!edit) {
        await trs.invitation.update({
          where: {
            url: url,
          },
          data: {
            visitor: res.visitor + 1,
          }
        });
      }

      temp = res;
    });
  } catch {
    return undefined;
  }

  if (temp) {
    delete temp.visitor;
  }

  return temp;
}
