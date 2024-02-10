import {authOptions} from "@/auth-config";
import {BadRequestError, NotAcceptableError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import getStatusCreator from "@/repositories/server/invitation/get-status-creator";
import claim from "@/repositories/server/voucher/claim";
import getSeller from "@/repositories/server/voucher/get-seller";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";

export async function POST(req: NextRequest) {
  try {
    // check request body
    const data = await req.json();
    if(!data.invitation) throw new BadRequestError("invitation");
    if(!data.id) throw new BadRequestError("id");

    // check access
    const session = await getServerSession(authOptions);
    if(!session || (session.role !== "seller")) throw new PermissionDeniedError();

    // check invitation valid
    const invitation = await getStatusCreator(data.invitation);
    const owner = await getSeller(data.id);
    if(!invitation) throw new PermissionDeniedError();
    if(owner !== invitation.creator) throw new PermissionDeniedError();
    if(invitation.status >= 20) throw new NotAcceptableError("Voucher tidak bisa digunakan untuk undangan ini");

    // perform
    await claim(data.id, data.invitation);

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