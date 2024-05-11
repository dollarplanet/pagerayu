import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {BadRequestError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import changeRole from "@/repositories/auth/change-role";
import getUser from "@/repositories/auth/get-user";

import {NextRequest} from "next/server";

/**
 * Fungsi ini digunakan untuk mengubah peran seorang pengguna menjadi 'seller'.
 * Proses:
 * 1. Memeriksa data masukan untuk keberadaan kandidat.
 * 2. Memeriksa bahwa kandidat bukan pemanggil fungsi.
 * 3. Memeriksa kevalidan pengguna kandidat.
 * 4. Memeriksa sponsor kandidat sebelum mengubah peran.
 * 5. Mengubah peran pengguna menjadi 'seller' menggunakan fungsi 'changeRole'.
 * 6. Jika kandidat memiliki voucher, membuat voucher menggunakan fungsi 'create'.
 * 
 * Respon:
 * - Sukses: Mengembalikan pesan "Berhasil" dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai.
 */

export async function PUT(req: NextRequest) {
  try {
    const data = await req.json();

    // Check request body
    if(!data.candidate) throw new BadRequestError("candidate");

    // Check candidate not the caller
    const session = await auth();
    if(!session || !["admin", "owner"].includes(session.role)) throw new PermissionDeniedError();
    if(data.candidate == session?.user.email) throw new BadRequestError("caller");

    // Check candidate user valid
    const candidate = await getUser(data.candidate);

    if(!candidate) throw new BadRequestError("candidate invalid");
    if(
      candidate.sponsor &&
      candidate.sponsor != session.user.email!
    ) throw new PermissionDeniedError();

    // change
    await changeRole({
      email: candidate.email,
      role: "seller",
      sponsor: session.user.email!,
    });

    // create voucher
    if (candidate.voucher) {
      try {
        await prismaServer.voucherActive.create({
          data: {
            seller: candidate.email,
          }
        });
      } catch(err) {
        // do nothing
      }
    }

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