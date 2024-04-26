import {stringify} from "@/helpers/utils";
import {BadRequestError, errorDecode} from "@/models/error-model";
import {list} from "@vercel/blob";
import {NextRequest} from "next/server";

/**
 * GET - Mengambil daftar gambar dari galeri undangan berdasarkan ID undangan.
 *
 * Endpoint ini digunakan untuk mengambil semua gambar yang tersimpan dalam galeri undangan
 * berdasarkan ID undangan yang diberikan melalui parameter query.
 *
 * Proses:
 * 1. Memvalidasi keberadaan parameter 'id' dalam query.
 * 2. Menggunakan fungsi 'list' dari '@vercel/blob' untuk mengambil daftar gambar berdasarkan prefix.
 *
 * Respon:
 * - Sukses: Mengembalikan daftar gambar dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika parameter 'id' tidak diberikan.
 */

export async function GET(req: NextRequest) {
  try {
    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("id")) throw new BadRequestError("id");

    const res = await list({
      prefix: `gallery/${data.get("id")}`,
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