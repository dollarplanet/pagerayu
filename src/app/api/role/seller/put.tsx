import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {BadRequestError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import changeRole from "@/repositories/auth/change-role";
import getUser from "@/repositories/auth/get-user";
import create from "@/repositories/voucher/create";
import {getServerSession} from "next-auth";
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
    const session = await getServerSession(authOptions);
    if(!session || !["admin", "owner"].includes(session.role)) throw new PermissionDeniedError();
    if(data.candidate == session?.user.id) throw new BadRequestError("caller");

    // Check candidate user valid
    const candidate = await getUser(data.candidate);

    if(!candidate) throw new BadRequestError("candidate invalid");
    if(
      candidate.sponsor &&
      candidate.sponsor != session.user.id
    ) throw new PermissionDeniedError();

    // change
    await changeRole({
      id: candidate.id,
      role: "seller",
      sponsor: session.user.id,
    });

    // create voucher
    if (candidate.voucher) {
      await create(candidate.id);
    }

    return new Response(
      stringify({
        message: "Berhasil",
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}