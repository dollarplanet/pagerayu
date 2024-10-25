"use server";

import {prismaServer} from "@/helpers/db";
import {addGreetingSchema} from "@/schemas/add-greeting-schema";
import {revalidatePath} from "next/cache";
import {safeParseAsync, InferInput} from "valibot";

export async function addGreetingAction(data: InferInput<typeof addGreetingSchema>) {
  // check request
  const {success} = await safeParseAsync(addGreetingSchema ,data);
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

  revalidatePath("/inv/" + data.url);
}