import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getByCreator from "@/repositories/server/invitation/get-by-creator";
import {getServerSession} from "next-auth";

/**
 * Ambil semua undangan milik creator
 */
export async function GET() {
  try {
    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || (session.role !== "seller")) throw new PermissionDeniedError();

    const res = await getByCreator(session.user.id);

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