import {stringify} from "@/helpers/utils";
import {errorDecode} from "@/models/error-model";
import getPayment from "@/repositories/server/invitation/get-payment";

/**
 * Ambil story undangan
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