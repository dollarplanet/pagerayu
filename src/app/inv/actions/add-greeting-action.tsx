"use server";

import {prismaServer} from "@/helpers/db";
import {zodAddGreeting} from "@/zods/zod-add-greeting";
import {revalidatePath} from "next/cache";

export default async function(data: {url: string, themeUrl: string, writer: string, present: boolean, description?: string}) {
  // check request
  const {success} = await zodAddGreeting.safeParseAsync(data);
  if (!success) return "Data tidak valid";

  // check invitation
  const invitation = await prismaServer.invitation.findUniqueOrThrow({
    where: {
      url: data.url,
    },
    select: {
      id: true,
    }
  });

  // add greeting
  await prismaServer.greeting.create({
    data: {
      writer: data.writer,
      present: data.present,
      description: data.description,
      invId: invitation.id,
    },
  });

  revalidatePath("/inv/" + data.themeUrl);
}