import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getStatusCreator from "@/repositories/invitation/get-status-creator";
import {zodAddPayment} from "@/zods/zod-add-payment";

import {NextRequest} from "next/server";
import {z} from "zod";

/**
 * Fungsi ini digunakan untuk menambahkan hadiah berdasarkan data yang diberikan.
 * Data hadiah harus sesuai dengan skema yang telah ditentukan.
 * 
 * Proses:
 * 1. Memeriksa data masukan dengan skema 'zodAddPayment'.
 * 2. Memeriksa sesi pengguna dan memastikan bahwa pengguna memiliki peran 'seller' atau 'consumer'.
 * 3. Memeriksa status undangan dan pembuat undangan sebelum menambahkan hadiah.
 * 4. Menambahkan data hadiah menggunakan fungsi 'addGift'.
 * 
 * Respon:
 * - Sukses: Mengembalikan pesan "Berhasil" dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai.
 */

export async function POST(req: NextRequest) {
  try {
    // check body
    const data: z.infer<typeof zodAddPayment> = await req.json();
    zodAddPayment.parse(data);

    // check caller
    const session = await auth();
    if (session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
    const stat = await getStatusCreator(data.invId);
    if ((stat.status >= 30) || (stat.creator !== session?.user.email)) throw new PermissionDeniedError();

    // add data
    await prismaServer.invitationGift.create({
      data: data,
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