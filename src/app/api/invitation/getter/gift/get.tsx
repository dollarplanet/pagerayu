import {stringify} from "@/helpers/utils";
import {BadRequestError, errorDecode} from "@/models/error-model";
import getGift from "@/repositories/invitation/get-gift";
import {NextRequest} from "next/server";

/**
 * GET - Mengambil hadiah undangan berdasarkan ID.
 *
 * Endpoint ini digunakan untuk mengambil detail hadiah dari undangan yang spesifik
 * berdasarkan ID undangan yang diberikan melalui parameter query.
 *
 * Proses:
 * 1. Memvalidasi keberadaan parameter 'id' dalam query.
 * 2. Menggunakan fungsi 'getGift' dari '@/repositories/invitation/get-gift' untuk mengambil detail hadiah.
 *
 * Respon:
 * - Sukses: Mengembalikan detail hadiah dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika parameter 'id' tidak diberikan.
 */

export async function GET(req: NextRequest) {
  try {
    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("id")) throw new BadRequestError("id");

    const res = await getGift(parseInt(data.get("id")!));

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