import {prismaServer} from "@/helpers/db";
import {randomInteger} from "@/helpers/utils";

export async function createVoucher(seller: string) {
  try {
    await prismaServer.voucher_active.create({
      data: {
        seller: seller,
      }
    });
  } catch(err) {
    return;
  }
}

export async function voucherOwnedBy(seller: string, id: number) {
  const res = await prismaServer.voucher_active.findFirstOrThrow({
    select: {
      seller: true,
    },
    where: {
      id: id,
    },
  });

  return res.seller === seller;
}

export async function claimVoucher(id: number, invitation: number) {
  const random = randomInteger(3, 5);

  await prismaServer.$transaction(async (tr) => {
    // delete active voucher
    const res = await tr.voucher_active.delete({
      where: {
        id: id,
      }
    });

    // save disabled voucher
    await tr.voucher_disable.create({
      data: {
        seller: res.seller,
        reason: "Terpakai",
        claimed: true,
        event_id: res.event_id,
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
    await tr.event_active.upsert({
      where: {
        seller: res.seller,
      },
      create: {
        seller: res.seller,
        challenge: random,
        challenge_remain: random,
      },
      update: {
        challenge: random,
        challenge_remain: random,
        updated_at: new Date(),
      }
    });
  });
}