"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {addGiftSchema} from "@/schemas/add-gift-schema";
import dayjs from "dayjs";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import {safeParseAsync, InferInput} from "valibot";

export async function addGiftAction(data: InferInput<typeof addGiftSchema>) {
  // check request
  const {success} = await safeParseAsync(addGiftSchema, data);
  if(!success) return "Data tidak valid";

  // check session
  const session = await currentSession();
  if(!session || !["SELLER", "CONSUMER"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check invitation
  const invitation = await prismaServer.invitation.findUnique({
    where: {
      url: data.url,
    },
    select: {
      id: true,
      status: true,
      trashedAt: true,
      creator: true,
      expiredAt: true,
    }
  });

  if (!invitation) return "Undangan tidak ditemukan";

  // check creator
  if(invitation.creator !== session.id) return redirect("/raise/forbidden");

  // validate status
  if(((invitation.status === STATUS.PAID) && dayjs().isAfter(invitation.expiredAt)) || invitation.trashedAt) return "Undangan tidak aktif";

  await prismaServer.gift.create({
    data: {
      accountName: data.accountName,
      accountNumber: data.accountNumber,
      paymentId: data.paymentId,
      invId: invitation.id,
    }
  });

  revalidatePath(`/inv/${data.url}`);
}