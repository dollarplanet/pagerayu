import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import deleteGift from "@/repositories/invitation/delete-gift";
import getGiftCreator from "@/repositories/invitation/get-gift-creator";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";
import {z} from "zod";

/**
 * Fungsi ini digunakan untuk menghapus hadiah berdasarkan ID yang diberikan.
 *
 * Proses:
 * 1. Memvalidasi data masukan dengan skema yang telah ditentukan.
 * 2. Memeriksa sesi pengguna dan memastikan bahwa pengguna memiliki peran 'seller' atau 'consumer'.
 * 3. Memeriksa apakah pengguna adalah pembuat hadiah dan status hadiah memungkinkan untuk dihapus.
 * 4. Menggunakan fungsi 'deleteGift' dari '@/repositories/invitation/delete-gift' untuk menghapus hadiah.
 *
 * Respon:
 * - Sukses: Mengembalikan pesan "Berhasil".
 * - Gagal: Mengembalikan error yang sesuai.
 */

export async function DELETE(req: NextRequest) {
  try {
    // check body
    const data = await req.json();
    const schema = z.object({
      id: z.coerce.bigint(),
    });
    schema.parse(data);

    // check caller
    const session = await getServerSession(authOptions);
    if(session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
    const stat = await getGiftCreator(data.id);
    if((stat.status >= 30) || (stat.creator !== session?.user.id)) throw new PermissionDeniedError();

    // delete
    await deleteGift(data.id);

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