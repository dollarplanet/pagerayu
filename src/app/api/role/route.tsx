import {supserver} from "@/helpers/supabase-server";
import {
  BadRequestError,
  errorDecode,
  PermissionDeniedError,
} from "@/models/error-model";
import {
  extractJWT,
  extractUser,
  getAccessGroup,
} from "@/repositories/server/auth-repository";
import {NextRequest} from "next/server";
import {verify} from "jsonwebtoken";
import {createVoucher} from "@/repositories/server/voucher-repository";
import changeRole from "@/repositories/server/auth/change-role";

async function verifyRequest(req: NextRequest) {
  const data = await req.json();
  const jwt = verify(
    extractJWT(req),
    process.env.JWT_SECRET!,
  );

  // Check request body
  if(!data.candidate) throw new BadRequestError("candidate");
  if(!data.group) throw new BadRequestError("group");

  // Check candidate not the caller
  if(data.candidate == jwt.sub) throw new BadRequestError("caller");

  // Check candidate user valid
  const {data: {user: candidateUser}, error} = await supserver.auth.admin
    .getUserById(data.candidate);
  if(error || !candidateUser) throw new BadRequestError("candidate invalid");
  if(
    candidateUser.app_metadata.sponsor &&
    candidateUser.app_metadata.sponsor != jwt.sub
  ) throw new PermissionDeniedError();

  // Check privileges
  const callerUser = await extractUser(req);
  const access = await getAccessGroup(data.group + "__update");

  if(!callerUser.app_metadata.role) throw new PermissionDeniedError();
  if(!access.includes(callerUser.app_metadata.role)) throw new PermissionDeniedError();

  return {
    candidate: candidateUser.id,
    caller: callerUser.id,
    group: data.group,
  };
} 

export async function PUT(req: NextRequest) {
  try {
    const {candidate, caller, group} = await verifyRequest(req);
    // Perform
    await changeRole(candidate, caller, group);
    await createVoucher(candidate);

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

export async function DELETE(req: NextRequest) {
  try {
    const {candidate} = await verifyRequest(req);

    // Perform
    await changeRole(candidate, null, null);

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
