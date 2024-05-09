import {prismaServer} from "@/helpers/db";
import {randomInteger} from "@/helpers/utils";

/**
 * Claim voucher untuk satu undangan dan lakukan aftermath
 */
export default async function(id: number, invitation: number) {
  const random = randomInteger(3, 5);

  await prismaServer.$transaction(async (tr) => {
    // delete active voucher
    const res = await tr.voucherActive.delete({
      where: {
        id: id,
      }
    });

    // save disabled voucher
    await tr.voucherDisable.create({
      data: {
        seller: res.seller,
        reason: "Terpakai",
        claimed: true,
        eventId: res.eventId,
      }
    });

    // update invitation status
    await tr.invitation.update({
      where: {
        id: invitation,
      },
      data: {
        status: 20,
      }
    });

    // create new event
    await tr.eventActive.upsert({
      where: {
        seller: res.seller,
      },
      create: {
        seller: res.seller,
        challenge: random,
        challengeRemain: random,
      },
      update: {
        challenge: random,
        challengeRemain: random,
        updatedAt: new Date(),
      }
    });
  });
}