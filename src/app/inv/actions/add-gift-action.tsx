"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {addGiftSchema} from "@/schemas/add-gift-schema";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import {safeParseAsync, InferInput} from "valibot";

export default async function(data: InferInput<typeof addGiftSchema>) {
  // check request
  const {success} = await safeParseAsync(addGiftSchema, data);
  if(!success) return "Data tidak valid";
  // extract url
  const url = data.themeUrl.split("/")[1];

  // check session
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check invitation
  const invitation = await prismaServer.invitation.findUnique({
    where: {
      url: url,
    },
    select: {
      id: true,
      status: true,
      trashedAt: true,
      creator: true,
    }
  });

  if (!invitation) return "Undangan tidak ditemukan";

  // check creator
  if(invitation.creator !== session.id) return redirect("/raise/forbidden");

  // validate status
  if((invitation.status >= STATUS.PAIDEXPIRED) || invitation.trashedAt) return "Undangan tidak aktif";

  await prismaServer.gift.create({
    data: {
      accountName: data.accountName,
      accountNumber: data.accountNumber,
      paymentId: data.paymentId,
      invId: invitation.id,
    }
  });

  revalidatePath(`/inv/${url}`);
}