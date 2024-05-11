import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {randomInteger} from "@/helpers/utils";
import {BadRequestError, NotAcceptableError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import getStatusCreator from "@/repositories/invitation/get-status-creator";

import {NextRequest} from "next/server";

/**
 * Fungsi ini digunakan untuk menangani permintaan POST pada voucher.
 * Proses:
 * 1. Memeriksa data body permintaan.
 * 2. Memeriksa akses pengguna dengan peran 'seller'.
 * 3. Memeriksa kevalidan undangan.
 * 4. Memeriksa pemilik undangan.
 * 5. Memeriksa status undangan sebelum klaim.
 * 6. Melakukan klaim voucher menggunakan fungsi 'claim'.
 * 
 * Respon:
 * - Sukses: Mengembalikan pesan "Berhasil" dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai.
 */

export async function POST(req: NextRequest) {
  try {
    // check request body
    const data = await req.json();
    if(!data.invitation) throw new BadRequestError("invitation");
    if(!data.id) throw new BadRequestError("id");

    // check access
    const session = await auth();
    if(!session || (session.role !== "seller")) throw new PermissionDeniedError();

    // check invitation valid
    const invitation = await getStatusCreator(data.invitation);
    const owner = (await prismaServer.voucherActive.findFirstOrThrow({
      select: {
        seller: true,
      },
      where: {
        id: data.id,
      },
    })).seller;
    if(!invitation) throw new PermissionDeniedError();
    if(owner !== invitation.creator) throw new PermissionDeniedError();
    if(invitation.status >= 20) throw new NotAcceptableError("Voucher tidak bisa digunakan untuk undangan ini");

    // perform
    const random = randomInteger(3, 5);

  await prismaServer.$transaction(async (tr) => {
    // delete active voucher
    const res = await tr.voucherActive.delete({
      where: {
        id: data.id,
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
        id: data.invitation,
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

    return new Response(
      JSON.stringify({
        message: "Berhasil",
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}