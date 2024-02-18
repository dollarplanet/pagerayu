import {authOptions} from "@/auth-config";
import {PermissionDeniedError, errorDecode} from "@/models/error-model";
import getStatusCreator from "@/repositories/server/invitation/get-status-creator";
import updateDetail from "@/repositories/server/invitation/update-detail";
import {zodDetail} from "@/zods/zod-invitation-detail";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";
import {z} from "zod";

export async function PUT(req: NextRequest) {
  try {
    // check body
    const data: z.infer<typeof zodDetail> = await req.json();
    zodDetail.parse(data);

    // check caller
    const session = await getServerSession(authOptions);
    if (session && !["seller", "consumer"].includes(session.role)) throw new PermissionDeniedError();
    const stat = await getStatusCreator(data.inv_id);
    if ((stat.status >= 30) || (stat.creator !== session?.user.id)) throw new PermissionDeniedError();

    // update
    await updateDetail(data);

    return new Response(
      JSON.stringify({
        message: "Berhasil",
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}