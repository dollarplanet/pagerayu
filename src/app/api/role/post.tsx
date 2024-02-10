import {authOptions} from "@/auth-config";
import {BadRequestError} from "@/models/error-model";
import {getServerSession} from "next-auth";
import {NextRequest} from "next/server";

export async function POST(req: NextRequest) {
  const data = await req.json();

  // Check request body
  if(!data.candidate) throw new BadRequestError("candidate");
  if(!data.group) throw new BadRequestError("group");

  // Check candidate not the caller
  const session = await getServerSession(authOptions);
  if(data.candidate == session?.user.id) throw new BadRequestError("caller");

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
}