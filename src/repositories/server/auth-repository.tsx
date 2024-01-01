import {supserver} from "@/helpers/supabase-server";
import {CredentialError} from "@/models/error-model";
import {verify} from "jsonwebtoken";
import {NextRequest} from "next/server";

export async function changeRole(
  candidate: string,
  sponsor: string | null,
  role: string,
) {
  await supserver.auth.admin.updateUserById(candidate, {
    role: role,
    app_metadata: {
      sponsor: sponsor,
    },
  });
}

export async function getAccessGroup(accessName: string): Promise<Array<string | null>> {
  const {data, error} = await supserver
    .from("access_group")
    .select("groups")
    .eq("access", accessName);

  if(error) throw new Error();
  return (data.length === 0) ? [] : data[0].groups;
}

export async function extractUser(req: NextRequest) {
  try {
    const payload = verify(
      extractJWT(req),
      process.env.JWT_SECRET!,
    );

    if(typeof payload == "string") throw new Error();

    const res = await supserver.auth.admin.getUserById(payload.sub ?? "");
    if(res.error) throw new Error();
    return res.data.user;
  } catch {
    throw new CredentialError();
  }
}

export function extractJWT(req: NextRequest) {
  const temp = req.headers.get("Authorization");
  if(!temp) throw new CredentialError();
  return temp.split(" ")[1];
}
