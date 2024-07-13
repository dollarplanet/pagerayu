import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {zodAddGift} from "@/zods/zod-add-gift";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import {z} from "zod";

export default async function(data: z.infer<typeof zodAddGift>) {
  // check request
  const {success} = await zodAddGift.safeParseAsync(data);
  if(!success) return "Data tidak valid";

  const url = data.themeUrl.split("/")[1];

  // check session
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  // check invitation
  const invitation = await prismaServer.invitation.findUniqueOrThrow({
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

  // check creator
  if(invitation.creator !== session.id) return redirect("/raise/forbidden");

  // validate status
  if((invitation.status < STATUS.PAIDEXPIRED) || invitation.trashedAt) return "Undangan tidak aktif";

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