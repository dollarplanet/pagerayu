import {stringify} from "@/helpers/utils";
import {BadRequestError, errorDecode} from "@/models/error-model";
import getStories from "@/repositories/server/invitation/get-stories";
import {NextRequest} from "next/server";

/**
 * Ambil story undangan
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