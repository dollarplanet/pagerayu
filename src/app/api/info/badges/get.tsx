import {authOptions} from "@/auth-config";
import {stringify} from "@/helpers/utils";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import countUnpaidByCreator from "@/repositories/server/invitation/count-unpaid-by-creator";
import {getServerSession} from "next-auth";

/**
 * Ambil informasi badges
 */
export async function GET() {
  try {
// check caller access
    const session = await getServerSession(authOptions);
    if(!session) throw new PermissionDeniedError();

    const unpaid = await countUnpaidByCreator(session.user.id);

    return new Response(
      stringify({
        message: "Berhasil",
        data: {
          unpaid: unpaid,
        },
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}