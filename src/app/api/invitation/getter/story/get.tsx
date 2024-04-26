import {stringify} from "@/helpers/utils";
import {BadRequestError, errorDecode} from "@/models/error-model";
import getStories from "@/repositories/invitation/get-stories";
import {NextRequest} from "next/server";

/**
 * Endpoint ini digunakan untuk mengambil cerita berdasarkan ID yang diberikan.
 * ID harus disertakan sebagai parameter pencarian dalam URL permintaan.
 * 
 * Contoh permintaan yang valid:
 * GET /api/invitation/getter/story/get?id=123
 * 
 * Respon yang berhasil akan mengembalikan data cerita dalam format JSON.
 * Jika ID tidak disertakan atau terjadi kesalahan lain, akan mengembalikan pesan kesalahan yang sesuai.
 */

export async function GET(req: NextRequest) {
  try {
    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("id")) throw new BadRequestError("id");

    const res = await getStories(parseInt(data.get("id")!));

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