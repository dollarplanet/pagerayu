import {authOptions} from "@/auth-config";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getUnpaid from "@/repositories/invitation/get-unpaid";
import {getServerSession} from "next-auth";
import json from "json-bigint";

/**
 * GET - Mengambil undangan yang belum dibayar.
 *
 * Endpoint ini digunakan untuk mengambil semua undangan yang belum dibayar oleh pengguna.
 *
 * Proses:
 * 1. Memeriksa sesi pengguna dan memastikan bahwa pengguna memiliki peran 'seller' atau 'consumer'.
 * 2. Menggunakan fungsi 'getUnpaid' dari '@/repositories/invitation/get-unpaid' untuk mengambil undangan yang belum dibayar.
 *
 * Respon:
 * - Sukses: Mengembalikan undangan yang belum dibayar dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika pengguna tidak memiliki izin yang cukup.
 */

export async function GET() {
  try {
    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    // get data
    const res = await getUnpaid(session.user.id);

    return new Response(
      json.stringify({
        message: "Berhasil",
        data: res,
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}