"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {prices} from "@/helpers/utils";
import {zodCreateInvitation} from "@/zods/zod-create-invitation";
import {copyFile} from "fs/promises";
import {redirect} from "next/navigation";
import {FieldValues} from "react-hook-form";
import {z} from "zod";

type ReturnType = {
  error?: string;
  done?: boolean;
}

/**
 * Represents the return type of the createInvitation function.
 *
 * @type {Object} ReturnType
 * @property {string} [error] - The error message, if any.
 * @property {boolean} [done] - Indicates if the operation is done.
 */
export default async function(raw: FieldValues): Promise<ReturnType> {
  try {
    await copyFile("D:\\self\\asset\\logo-01.png", "Y:\\var\\www\\images\\logo-01.png");

    // check body
    const {success} = zodCreateInvitation.safeParse(raw);
    if(!success) {
      return {error: "Data tidak valid"};
    }

    const data = raw as z.infer<typeof zodCreateInvitation>;

    // lower case url
    data.url = data.url.toLowerCase();

    // check caller access
    const session = await currentSession();
    if(!session || !["consumer", "seller"].includes(session.role)) {
      redirect("/raise/forbidden");
    }

    // check url available
    const temp = await prismaServer.invitation.count({
      where: {
        url: data.url,
      }
    });
    const exist = temp > 0;
    if(exist) {
      return {error: "URL sudah digunakan"};
    }

    const expiredDate = new Date();
    expiredDate.setDate(expiredDate.getDate() + 2);

    const theme = await prismaServer.theme.findFirstOrThrow({
      where: {
        id: data.theme,
      },
    });

    await prismaServer.invitation.create({
      data: {
        status: STATUS.UNPAID,
        url: data.url,
        man: data.man,
        woman: data.woman,
        query: `${data.man} ${data.woman} ${data.url}`,
        creator: (await prismaServer.user.findUniqueOrThrow({
          where: {
            email: session.email,
          },
          select: {
            id: true,
          }
        })).id,
        themeId: data.theme,
        tag: prices(session.role),
        expiredAt: expiredDate,
        invitationDetail: {
          create: {
            sentence1: theme.sentence1,
            sentence2: theme.sentence2,
            sentence3: theme.sentence3,
            sentence4: theme.sentence4,
            sentence5: theme.sentence5,
            sentence6: theme.sentence6,
            sentence7: theme.sentence7,
            title1: theme.title1,
            title2: theme.title2,
            title3: theme.title3,
            title4: theme.title4,
            title5: theme.title5,
            title6: theme.title6,
            title7: theme.title7,
            title8: theme.title8,
            title9: theme.title9,
          }
        },
      },
    });

    return {done: true};
  } catch(err: any) {
    return {error: err.message};
  }
}