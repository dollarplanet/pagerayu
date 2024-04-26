import {stringify} from "@/helpers/utils";
import {BadRequestError, errorDecode} from "@/models/error-model";
import getDetail from "@/repositories/invitation/get-detail";
import {NextRequest} from "next/server";

/**
 * GET - Mengambil detail undangan berdasarkan ID.
 *
 * Endpoint ini digunakan untuk mengambil detail undangan berdasarkan ID yang diberikan melalui parameter query.
 *
 * Proses:
 * 1. Memvalidasi keberadaan parameter 'id' dalam query.
 * 2. Menggunakan fungsi 'getDetail' dari '@/repositories/invitation/get-detail' untuk mengambil detail undangan.
 *
 * Respon:
 * - Sukses: Mengembalikan detail undangan dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika parameter 'id' tidak diberikan.
 */

export async function GET(req: NextRequest) {
  try {
    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("id")) throw new BadRequestError("id");

    const res = await getDetail(parseInt(data.get("id")!));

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