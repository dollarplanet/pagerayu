import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import countUnpaidByCreator from "@/repositories/invitation/count-unpaid-by-creator";
import getIds from "@/repositories/invoice/get-ids";
import {getServerSession} from "next-auth";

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
    const session = await getServerSession(authOptions);
    if(!session) throw new PermissionDeniedError();

    const unpaid = await countUnpaidByCreator(session.user.id);
    const pendingInvoice = await getIds(session.user.id);

    return new Response(
      stringify({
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