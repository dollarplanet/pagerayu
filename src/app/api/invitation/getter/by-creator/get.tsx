import {auth} from "@/auth-config";
import {BadRequestError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import getByCreator from "@/repositories/invitation/get-by-creator";

import {NextRequest} from "next/server";

/**
 * GET - Mengambil undangan berdasarkan pembuatnya.
 *
 * Endpoint ini digunakan untuk mengambil daftar undangan yang dibuat oleh pengguna yang terautentikasi.
 * Pengguna harus terautentikasi dan memiliki peran 'seller' atau 'consumer'.
 *
 * Parameter Query:
 * - cursor: integer - Cursor untuk pagination, menunjukkan ID terakhir dari undangan yang diambil sebelumnya.
 *
 * Proses:
 * 1. Memvalidasi keberadaan parameter 'cursor' dalam query.
 * 2. Memeriksa akses pengguna dan memastikan pengguna adalah 'seller' atau 'consumer'.
 * 3. Mengambil data undangan berdasarkan ID pembuat dan cursor yang diberikan.
 *
 * Respon:
 * - Sukses: Mengembalikan daftar undangan dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika parameter 'cursor' tidak diberikan atau pengguna tidak memiliki akses.
 */

export async function GET(req: NextRequest) {
  try {
    const pageLimit = 10;

    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("cursor")) throw new BadRequestError("cursor");

    // check caller access  
    const session = await auth();
    if(!session || !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    const res = await getByCreator({
      creator: session.user.email!,
      cursor: parseInt(data.get("cursor")!),
      take: pageLimit,
      query: data.get("query") ?? undefined,
    });

    return new Response(
      JSON.stringify({
        message: "Berhasil",
        data: res,
        cursor: res.length > 0 ? res[res.length - 1].id : 0,
        done: (res.length < pageLimit) || (res.length == 0),
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}