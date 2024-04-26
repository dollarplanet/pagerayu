import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import addGift from "@/repositories/invitation/add-gift";
import getStatusCreator from "@/repositories/invitation/get-status-creator";
import {zodAddPayment} from "@/zods/zod-add-payment";
import {getServerSession} from "next-auth";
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
    const session = await getServerSession(authOptions);
    if (session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
    const stat = await getStatusCreator(data.inv_id);
    if ((stat.status >= 30) || (stat.creator !== session?.user.id)) throw new PermissionDeniedError();

    // add data
    await addGift(data);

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