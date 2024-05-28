"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {prices} from "@/helpers/utils";
import {zodCreateInvitation} from "@/zods/zod-create-invitation";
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
    console.log(raw);
    // check body
    const {success} = zodCreateInvitation.safeParse(raw);
    if (!success) {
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
        creator: session.user.email,
        themeId: data.theme,
        tag: prices(session.role),
        expiredAt: expiredDate,
        invitationDetail: {
          create: {
            contractAddress: "Jalan pelaminan raya",
            receptionAddress: "Hotel permata indah",
            music: "https://www.youtube.com/watch?v=3JXCj6RK2B4",
            manNickname: "Pria",
            manMother: "Ibu Pria",
            manFather: "Ayah Pria",
            womanNickname: "Wanita",
            womanMother: "Ibu Wanita",
            womanFather: "Ayah Wanita",
            ladiesFirst: true,
            contractAt: new Date((new Date()).setSeconds(0)),
            receptionAt: new Date((new Date()).setSeconds(0)),
            giftSentence: theme.giftSentence,
            openingSentence: theme.openingSentence,
            greetingWarning: theme.greetingWarning,
            quote: theme.quote,
            contractTitle: theme.contractTitle,
            envelopeTitle: theme.envelopeTitle,
            upperTitle: theme.upperTitle,
            giftTitle: theme.giftTitle,
            greetingTitle: theme.greetingTitle,
            receptionTitle: theme.receptionTitle,
            storyTitle: theme.storyTitle,
            closingSentence: theme.closingSentence,
            bg: theme.bg,
            decor1: theme.decor1,
            decor2: theme.decor2,
            decor3: theme.decor3,
            decor4: theme.decor4,
            decor5: theme.decor5,
            divider: theme.divider,
            frame: theme.frame,
          },
        },
      },
    });

    return {done: true};
  } catch(err: any) {
    return {error: err.message};
  }
}