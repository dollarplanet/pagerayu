import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import addStory from "@/repositories/invitation/add-story";
import getStatusCreator from "@/repositories/invitation/get-status-creator";
import {zodAddStory} from "@/zods/zod-add-story";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";
import {z} from "zod";

/**
 * Fungsi ini digunakan untuk menambahkan cerita berdasarkan data yang diberikan.
 * Data cerita harus sesuai dengan skema 'zodAddStory' yang telah ditentukan.
 * 
 * Proses:
 * 1. Memeriksa data masukan dengan skema 'zodAddStory'.
 * 2. Memeriksa sesi pengguna dan memastikan bahwa pengguna memiliki peran 'seller' atau 'consumer'.
 * 3. Memeriksa status undangan dan pembuat cerita sebelum menambahkan cerita.
 * 4. Menambahkan data cerita menggunakan fungsi 'addStory'.
 * 
 * Respon:
 * - Sukses: Mengembalikan pesan "Berhasil" dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai.
 */

export async function POST(req: NextRequest) {
  try {
    // check body
    const data: z.infer<typeof zodAddStory> = await req.json();
    zodAddStory.parse(data);

    // check caller
    const session = await getServerSession(authOptions);
    if (session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
    const stat = await getStatusCreator(data.inv_id);
    if ((stat.status >= 30) || (stat.creator !== session?.user.id)) throw new PermissionDeniedError();

    // add data
    await addStory(data);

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