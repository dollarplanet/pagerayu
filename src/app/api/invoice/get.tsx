import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {BadRequestError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import getByCreator from "@/repositories/invoice/get-by-creator";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";

/**
 * Fungsi ini digunakan untuk mengambil data invoice berdasarkan pembuatnya.
 * Data invoice akan diambil berdasarkan cursor yang diberikan.
 * 
 * Proses:
 * 1. Memeriksa apakah cursor telah diberikan dalam data URL.
 * 2. Memeriksa sesi pengguna dan memastikan bahwa pengguna memiliki peran 'seller' atau 'consumer'.
 * 3. Mengambil data invoice berdasarkan pembuatnya menggunakan fungsi 'getByCreator'.
 * 4. Mengembalikan data invoice dalam format JSON beserta cursor dan status selesai.
 * 
 * Respon:
 * - Sukses: Mengembalikan pesan "Berhasil" dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai.
 */

export async function GET(req: NextRequest) {
  try {
    const pageLimit = 5;

    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("cursor")) throw new BadRequestError("cursor");

    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    const res = await getByCreator({
      creator: session.user.id,
      cursor: parseInt(data.get("cursor")!),
      take: pageLimit,
    });

    return new Response(
      stringify({
        message: "Berhasil",
        data: res,
        cursor: res.success.length > 0 ? res.success[res.success.length - 1].id : 0,
        done: (res.success.length < pageLimit) || (res.success.length == 0),
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}