import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getStatusCreator from "@/repositories/invitation/get-status-creator";
import {zodAddStory} from "@/zods/zod-add-story";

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
    const session = await auth();
    if (session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
    const stat = await getStatusCreator(data.invId);
    if ((stat.status >= 30) || (stat.creator !== session?.user.email)) throw new PermissionDeniedError();

    // add data
    await prismaServer.invitationStory.create({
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