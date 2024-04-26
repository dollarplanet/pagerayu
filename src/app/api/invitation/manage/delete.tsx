import {authOptions} from "@/auth-config";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getStatusCreator from "@/repositories/invitation/get-status-creator";
import moveToTrash from "@/repositories/invitation/move-to-trash";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";
import {z} from "zod";

/**
 * DELETE - Menghapus undangan.
 *
 * Endpoint ini digunakan untuk menghapus undangan berdasarkan ID yang diberikan.
 *
 * Proses:
 * 1. Memvalidasi data masukan dengan skema yang telah ditentukan.
 * 2. Memeriksa sesi pengguna dan memastikan bahwa pengguna memiliki peran 'seller'.
 * 3. Memeriksa apakah pengguna adalah pembuat undangan dan status undangan memungkinkan untuk dihapus.
 * 4. Menggunakan fungsi 'moveToTrash' dari '@/repositories/invitation/move-to-trash' untuk memindahkan undangan ke tempat sampah.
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
      id: z.number(),
    });
    schema.parse(data);

    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || (session.role !== "seller")) throw new PermissionDeniedError();
    const check = await getStatusCreator(data.id);
    if(
      (check.creator !== session.user.id) ||
      (check.status < 20) ||
      (check.status >= 30)) {
      throw new PermissionDeniedError();
    }

    await moveToTrash(data.id);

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