"use server";

import {currentSession} from "@/helpers/current-session";
import {prismaServer} from "@/helpers/db";
import {isForbidden} from "@/helpers/is-forbidden";
import {STATUS} from "@/helpers/status";
import {oneDay} from "@/helpers/utils";
import { revalidatePath } from "next/cache";
import {redirect} from "next/navigation";

export async function voucherAction(invitationId: number) {
  // check caller access
  const session = await currentSession();

  if(!session) {
    throw new Error();
  }

  if (await isForbidden(session.role, "CHECKOUT_VOUCHER")) {
    redirect("/raise/forbidden");
  }

  // check has voucher
  const activeVoucherCount = await prismaServer.voucherActive.count({
    where: {
      seller: session.id,
    }
  });

  if(activeVoucherCount === 0) throw new Error();

  // check invitation valid
  const invData = await prismaServer.invitation.findFirst({
    where: {
      id: invitationId,
    },
    orderBy: {
      tag: "desc",
    }
  });

  if(!invData) throw new Error();
  if(invData.status >= STATUS.PAID) throw new Error();
  if(invData.trashedAt) throw new Error();

  // Get User
  const user = await prismaServer.user.findUniqueOrThrow({
    where: {
      email: session.email,
    },
    select: {
      name: true,
      eventRoll: true,
      eventActive: true,
    }
  });

  // voucher process
  await prismaServer.$transaction(async (trs) => {
    // update invitation status
    await trs.invitation.update({
      data: {
        status: STATUS.PAID,
        updatedAt: new Date(),
        expiredAt: new Date((new Date).getTime() + (oneDay * 365)),
      },
      where: {
        url: invData.url,
      }
    });

    // delete old success message 
    await trs.successMessage.deleteMany({
      where: {
        creator: session.id,
      }
    });

    // create success message
    await trs.successMessage.create({
      data: {
        message: invData.url,
        creator: session.id,
      }
    });

    // disable voucher
    const res = await trs.voucherActive.delete({
      where: {
        seller: session.id,
      },
    });

    const voucherCreated = await trs.voucherDisable.create({
      data: {
        claimed: true,
        eventId: res.eventId,
        seller: res.seller,
      }
    });


    const orderId = "VOUCHER" + session.id + Date.now() + invitationId;
    // create invoice
    const createResult = await trs.transactionSuccess.create({
      select: {
        id: true,
      },
      data: {
        method: "VOUCHER",
        voucherId: voucherCreated.id,
        creator: session.id,
        query: `${orderId} ${invData.url} ${invData.man} ${invData.woman}`,
        price: 0,
        url: "",
        orderId: orderId,
      }
    });

    // add items
    await trs.itemSuccess.create({
      data: {
        name: `${invData.url} (${invData.man} & ${invData.woman})`,
        price: 0,
        url: invData.url,
        transactionId: createResult.id,
      }
    });

    // create new event
    if(user.eventRoll && !user.eventActive && process.env.EVENT_CHALLENGE) {
      await trs.eventActive.create({
        data: {
          challenge: parseInt(process.env.EVENT_CHALLENGE),
          challengeRemain: parseInt(process.env.EVENT_CHALLENGE),
          seller: session.id,
        }
      });
    }
  });

  revalidatePath("/checkout");
  revalidatePath("/transaction");
  revalidatePath("/invitation");

  // redirect
  redirect("/invitation/success?voucher=on");
}