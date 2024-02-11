import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {BadRequestError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import getByCreator from "@/repositories/server/invitation/get-by-creator";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";

/**
 * Ambil semua undangan milik creator
 */
export async function GET(req: NextRequest) {
  try {
    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("cursor")) throw new BadRequestError("cursor");

    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || (session.role !== "seller")) throw new PermissionDeniedError();

    const res = await getByCreator(session.user.id, parseInt(data.get("cursor")!));

    return new Response(
      stringify({
        message: "Berhasil",
        data: res,
        cursor: res.length > 0 ? res[res.length - 1].id : 0,
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}