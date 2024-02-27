import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {BadRequestError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import getByCreator from "@/repositories/invoice/get-by-creator";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";

/**
 * Ambil semua invoice milik creator
 */
export async function GET(req: NextRequest) {
  try {
    const pageLimit = 5;

    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("cursor")) throw new BadRequestError("cursor");

    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    const res = await getByCreator({
      creator: session.user.id,
      cursor: parseInt(data.get("cursor")!),
      take: pageLimit,
    });

    return new Response(
      stringify({
        message: "Berhasil",
        data: res,
        cursor: res.success.length > 0 ? res.success[res.success.length - 1].id : 0,
        done: (res.success.length < pageLimit) || (res.success.length == 0),
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}