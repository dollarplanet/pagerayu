import {errorDecode} from "@/models/error-model";
import getKatalog from "@/repositories/theme/get-katalog";
import {NextRequest} from "next/server";

/**
 * Mengambil katalog tema yang tersedia pada server
 * 
 * Endpoint ini mengambil katalog tema yang tersedia pada server.
 * 
 * @throws {Error} jika terjadi error pada server
 * @example
 * import {fetch} from "whatwg-fetch";
 * 
 * fetch("/api/theme", {
 *   method: "GET",
 * })
 *   .then(res => res.json())
 *   .then(res => console.log(res));
 */

export async function GET(req: NextRequest) {
  try {
    const data = req.nextUrl.searchParams;
    const res = await getKatalog(data.get("id") ? parseInt(data.get("id")!) : undefined);
    return new Response(JSON.stringify({
      message: "Berhasil",
      data: res,
    }), {headers: {"Content-Type": "application/json"}});
  } catch(err) {
    return await errorDecode(err);
  }
}