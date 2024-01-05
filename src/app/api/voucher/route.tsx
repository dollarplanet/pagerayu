import {BadRequestError, NotAcceptableError, PermissionDeniedError, errorDecode} from "@/models/error-model";
import {extractUser, getAccessGroup} from "@/repositories/server/auth-repository";
import {invitationCanUseVoucher} from "@/repositories/server/invitation-repository";
import {claimVoucher, voucherOwnedBy} from "@/repositories/server/voucher-repository";
import {NextRequest} from "next/server";

export async function POST(req: NextRequest) {
  try {
    // check request body
    const data = await req.json();
    if(!data.invitation) throw new BadRequestError("invitation");
    if(!data.id) throw new BadRequestError("id");

    // check access
    const caller = await extractUser(req);
    const access = await getAccessGroup("voucher__claim");
    if(!caller.app_metadata.role) throw new PermissionDeniedError();
    if(!access.includes(caller.app_metadata.role)) throw new PermissionDeniedError();

    // check invitation valid
    const invValid = await invitationCanUseVoucher(data.invitation, caller.id);
    if(!invValid) throw new NotAcceptableError("Voucher tidak bisa digunakan untuk undangan ini");

    // check caller valid
    const valid = await voucherOwnedBy(caller.id, data.id);
    if(!valid) throw new PermissionDeniedError();

    // perform
    await claimVoucher(data.id, data.invitation);

    return new Response(
      JSON.stringify({
        msg: "Berhasil",
      }),
      {headers: {"Content-Type": "application/json"}},
    );
  } catch(err) {
    return await errorDecode(err);
  }
}