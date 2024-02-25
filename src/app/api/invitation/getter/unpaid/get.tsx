import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getUnpaid from "@/repositories/invitation/get-unpaid";
import {getServerSession} from "next-auth";


/**
 * Mendapatkan data unpaid
 */
export async function GET() {
  try {
    // check caller access
    const session = await getServerSession(authOptions);
    if(!session || !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();

    // get data
    const res = await getUnpaid(session.user.id);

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