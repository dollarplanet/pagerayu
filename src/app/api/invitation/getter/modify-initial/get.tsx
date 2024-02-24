import {stringify} from "@/helpers/utils";
import {BadRequestError, errorDecode} from "@/models/error-model";
import getModifyInit from "@/repositories/invitation/get-modify-init";
import {list} from "@vercel/blob";
import {NextRequest} from "next/server";

/**
 * Ambil initial modify undangan
 */
export async function GET(req: NextRequest) {
  try {
    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("id")) throw new BadRequestError("id");

    const gallery = await list({
      prefix: `gallery/${data.get("id")}`,
    });

    const res = await getModifyInit(parseInt(data.get("id")!));

    return new Response(
      stringify({
        message: "Berhasil",
        data: {
          gallery: gallery,
          ...res
        },
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}