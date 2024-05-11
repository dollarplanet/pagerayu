import {auth} from "@/auth-config";
import {prismaServer} from "@/helpers/db";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getIds from "@/repositories/invoice/get-ids";


/**
 * GET - Mengambil informasi tentang jumlah undangan yang belum dibayar dan jumlah invoice yang tertunda.
 *
 * Endpoint ini digunakan untuk mengambil jumlah undangan yang belum dibayar dan jumlah invoice yang tertunda
 * berdasarkan pengguna yang terautentikasi.
 *
 * Proses:
 * 1. Memvalidasi sesi pengguna.
 * 2. Menghitung jumlah undangan yang belum dibayar oleh pembuat.
 * 3. Mengambil ID dari invoice yang tertunda.
 *
 * Respon:
 * - Sukses: Mengembalikan jumlah undangan yang belum dibayar dan jumlah invoice yang tertunda.
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika pengguna tidak terautentikasi.
 */

export async function GET() {
  try {
    // check caller access
    const session = await auth();
    if(!session) throw new PermissionDeniedError();

    const unpaid = await prismaServer.invitation.count({
      where: {
        creator: session.user.email,
        status: {
          lt: 15,
        }
      },
    });
    const pendingInvoice = await getIds(session.user.email!);

    return new Response(
      JSON.stringify({
        message: "Berhasil",
        data: {
          unpaid: unpaid,
          invoice: pendingInvoice.length,
        },
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}