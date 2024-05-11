import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getStatusCreator from "@/repositories/invitation/get-status-creator";
import {zodDetail} from "@/zods/zod-invitation-detail";

import {NextRequest} from "next/server";
import {z} from "zod";


/**
 * Fungsi ini digunakan untuk memperbarui detail undangan berdasarkan data yang diberikan.
 * Data undangan harus sesuai dengan skema yang telah ditentukan.
 * 
 * Proses:
 * 1. Memeriksa data masukan dengan skema 'zodDetail'.
 * 2. Memeriksa sesi pengguna dan memastikan bahwa pengguna memiliki peran 'seller' atau 'consumer'.
 * 3. Memeriksa status undangan dan pembuat undangan sebelum melakukan pembaruan.
 * 4. Memperbarui detail undangan menggunakan fungsi 'updateDetail'.
 * 
 * Respon:
 * - Sukses: Mengembalikan pesan "Berhasil" dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai.
 */

export async function PUT(req: NextRequest) {
  try {
    // check body
    const data: z.infer<typeof zodDetail> = await req.json();
    zodDetail.parse(data);

    // check caller
    const session = await auth();
    if (session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
    const stat = await getStatusCreator(data.invId);
    if ((stat.status >= 30) || (stat.creator !== session?.user.email)) throw new PermissionDeniedError();

    // update
    await prismaServer.invitationDetail.update({
      data: data,
      where: {
        invId: data.invId,
      }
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