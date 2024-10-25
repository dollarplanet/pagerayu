"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import {Timezone} from "@prisma/client";

export async function updateDateAction(data: {url: string, key: string, value: Date, timezone: Timezone}) {
  // check session
  const session = await currentSession();
  if(!session || !["SELLER", "CONSUMER"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check key for only allowed keys
  const allowedKeys = [
    "contract",   
    "reception",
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

  const timezoneKey = data.key + "Timezone";

  // update invitation
  await prismaServer.detail.update({
    where: {
      invId: invitation.id,
    },
    data: {
      [data.key]: data.value,
      [timezoneKey]: data.timezone,
      updatedAt: new Date(),
    },
  });

  revalidatePath(`/inv/${data.url}`);
}