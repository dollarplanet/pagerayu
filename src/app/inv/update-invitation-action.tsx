"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {redirect} from "next/navigation";
import {delay} from "@/helpers/utils";
import {revalidatePath} from "next/cache";

export default async function(data: {url: string, key: string, value: any}) {
  await delay(3000);

  // check session
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check key for only allowed keys
  const allowedKeys = [
    "contractAddress",
    "contractDate",
    "contractTime",
    "contractLatitude",
    "contractLongitude",
    "receptionAddress",
    "receptionDate",
    "receptionTime",
    "receptionLatitude",
    "receptionLongitude",
    "music",
    "video",
    "manNickname",
    "manMother",
    "manFather",
    "womanNickname",
    "womanMother",
    "womanFather",
    "ladiesFirst",
    "sentence1",
    "sentence2",
    "sentence3",
    "sentence4",
    "sentence5",
    "sentence6",
    "sentence7",
    "title1",
    "title2",
    "title3",
    "title4",
    "title5",
    "title6",
    "title7",
    "title8",
    "title9",
  ];
  if(!allowedKeys.includes(data.key)) {
    redirect("/raise/forbidden");
  }

  // check creator
  const invitation = await prismaServer.invitation.findUniqueOrThrow({
    where: {
      url: data.url.split("/")[1],
    },
    select: {
      id: true,
      creator: true,
    },
  });

  if(invitation.creator !== session.id) return redirect("/raise/forbidden");

  // update invitation
  await prismaServer.invitationDetail.update({
    where: {
      invId: invitation.id,
    },
    data: {
      [data.key]: data.value,
      updatedAt: new Date(),
    },
  });

  revalidatePath(`/inv/${data.url}`);
}