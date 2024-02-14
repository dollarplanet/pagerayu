import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {BadRequestError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import searchByCreator from "@/repositories/server/invitation/search-by-creator";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";

/**
 * Cari undangan milik creator
 */
export async function GET(req: NextRequest) {
  try {
    const pageLimit = 10;

    // check body
    const data = req.nextUrl.searchParams;
    if(!data.get("query")) throw new BadRequestError("query");

    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    const res = await searchByCreator({
      creator: session.user.id,
      take: pageLimit,
      query: data.get("query")!,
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