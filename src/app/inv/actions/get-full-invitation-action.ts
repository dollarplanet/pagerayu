"use server";

import { prismaServer } from "@/helpers/db";
import { STATUS } from "@/helpers/status";
import { detail, gallery, gift, greeting, payment, roleEnum, story } from "@prisma/client";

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
  user: {
    logo: string | null;
    name: string | null;
    address: string | null;
    role: roleEnum;
    phoneNumber: string | null;
  } | null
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
