"use server";
import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import isForbidden from "@/helpers/is-forbidden";
import {STATUS} from "@/helpers/status";
import {oneDay} from "@/helpers/utils";
import {createInvitationSchema} from "@/schemas/create-invitation-schema";
import {redirect} from "next/navigation";
import {InferInput, safeParseAsync} from "valibot";

export default async function(data: InferInput<typeof createInvitationSchema>) {
  // check body
  const {success} = await safeParseAsync(createInvitationSchema, data);
  if(!success) return "Data tidak valid";


  // check caller access
  const session = await currentSession();

  if(!session) {
    redirect("/");
  }

  if (await isForbidden(session.role, "INVITATION_CREATE")) {
    redirect("/");
  }

  // set expired
  const expiredDate = new Date();
  expiredDate.setDate(expiredDate.getDate() + 2);

  // get theme
  const theme = await prismaServer.theme.findFirstOrThrow({
    where: {
      id: data.theme,
    },
  });
  const fullUrl = theme.url + "/" + data.url;

  // check url available
  const temp = await prismaServer.invitation.count({
    where: {
      url: fullUrl,
    }
  });
  const exist = temp > 0;
  if(exist) return "URL sudah digunakan";

  // create invitation
  await prismaServer.invitation.create({
    data: {
      password: data.password,
      status: STATUS.UNPAID,
      url: fullUrl,
      man: data.man,
      woman: data.woman,
      query: `${data.man} ${data.woman} ${data.url}`,
      creator: session.id,
      themeId: data.theme,
      thumb: theme.thumb,
      tag: session.role == "SELLER" ? theme.seller : theme.consumer,
      expiredAt: expiredDate,
      galleryOn: theme.galleryOn,
      storyOn: theme.storyOn,
      detail: {
        create: {
          countdownDate: new Date((new Date()).getTime() + (oneDay * 30)),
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
          title10: theme.title10,
          title11: theme.title11,
          manPhoto: theme.manPhoto,
          womanPhoto: theme.womanPhoto,
          cover: theme.cover,
        }
      },
    },
  });

  return redirect("/invitation");
}