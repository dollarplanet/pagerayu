"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";

export async function updateInvitationAction(data: {url: string, key: string, value: any}) {
  // check session
  const session = await currentSession();
  if(!session || !["SELLER", "CONSUMER"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check key for only allowed keys
  const allowedKeys = [
    "contractAddress",
    "contract",
    "contractOne",
    "contractTwo",
    "contractThree",
    "contractFour",
    "contractFive",
    "contractLatitude",
    "contractLongitude",
    "receptionAddress",
    "reception",
    "receptionOne",
    "receptionTwo",
    "receptionThree",
    "receptionFour",
    "receptionFive",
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
    "title1",
    "title2",
    "title3",
    "title4",
    "title5",
    "title6",
    "title7",
    "title8",
    "title9",
    "title10",
    "title11",
    "title12",
  ];
  if(!allowedKeys.includes(data.key)) {
    redirect("/raise/forbidden");
  }

  // check creator
  const invitation = await prismaServer.invitation.findUniqueOrThrow({
    where: {
      url: data.url,
    },
    select: {
      id: true,
      creator: true,
    },
  });

  if(invitation.creator !== session.id) return redirect("/raise/forbidden");

  // update invitation
  await prismaServer.detail.update({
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