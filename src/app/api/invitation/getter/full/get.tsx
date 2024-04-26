import {stringify} from "@/helpers/utils";
import {BadRequestError, errorDecode} from "@/models/error-model";
import getFull from "@/repositories/invitation/get-full";
import {NextRequest} from "next/server";

/**
 * GET - Mengambil detail lengkap undangan berdasarkan URL.
 *
 * Endpoint ini digunakan untuk mengambil informasi lengkap dari undangan yang spesifik
 * berdasarkan URL yang diberikan melalui parameter query.
 *
 * Proses:
 * 1. Memvalidasi keberadaan parameter 'url' dalam query.
 * 2. Menggunakan fungsi 'getFull' dari '@/repositories/invitation/get-full' untuk mengambil data lengkap undangan.
 *
 * Respon:
 * - Sukses: Mengembalikan informasi lengkap undangan dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai, misalnya jika parameter 'url' tidak diberikan.
 */

export async function GET(req: NextRequest) {
  try {
    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("url")) throw new BadRequestError("url");

    const res = await getFull(data.get("url")!);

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