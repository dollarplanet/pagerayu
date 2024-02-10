import {stringify} from "@/helpers/utils";
import {BadRequestError, errorDecode} from "@/models/error-model";
import getFull from "@/repositories/server/invitation/get-full";
import {NextRequest} from "next/server";

/**
 * Ambil satu undangan lengkap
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