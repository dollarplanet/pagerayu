import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {BadRequestError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import searchByCreator from "@/repositories/invitation/search-by-creator";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";


/**
 * GET - Mengambil undangan berdasarkan pembuat.
 *
 * Endpoint ini digunakan untuk mencari undangan yang dibuat oleh pengguna berdasarkan query pencarian yang diberikan.
 *
 * Proses:
 * 1. Memvalidasi keberadaan parameter 'query' dalam query.
 * 2. Memeriksa sesi pengguna dan memastikan bahwa pengguna memiliki peran 'seller' atau 'consumer'.
 * 3. Menggunakan fungsi 'searchByCreator' dari '@/repositories/invitation/search-by-creator' untuk mencari undangan.
 *
 * Respon:
 * - Sukses: Mengembalikan undangan yang ditemukan dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika parameter 'query' tidak diberikan atau pengguna tidak memiliki izin yang cukup.
 */

export async function GET(req: NextRequest) {
  try {
    const pageLimit = 10;

    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("query")) throw new BadRequestError("query");

    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    const res = await searchByCreator({
      creator: session.user.id,
      take: pageLimit,
      query: data.get("query")!,
    });

    return new Response(
      stringify({
        message: "Berhasil",
        data: res,
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}