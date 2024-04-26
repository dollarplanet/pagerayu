import {stringify} from "@/helpers/utils";
import {errorDecode} from "@/models/error-model";
import getPayment from "@/repositories/invitation/get-payment";

/**
 * GET - Mengambil informasi pembayaran undangan.
 *
 * Endpoint ini digunakan untuk mengambil informasi pembayaran dari undangan.
 *
 * Proses:
 * 1. Menggunakan fungsi 'getPayment' dari '@/repositories/invitation/get-payment' untuk mengambil informasi pembayaran.
 *
 * Respon:
 * - Sukses: Mengembalikan informasi pembayaran dalam format JSON.
 * - Gagal: Mengembalikan error yang sesuai.
 */

export async function GET() {
  try {
    const res = await getPayment();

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