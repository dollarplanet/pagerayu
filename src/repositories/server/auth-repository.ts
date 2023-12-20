import { supserver } from "@/helpers/supabase-server";
import { CredentialError } from "@/models/error-model";
import { verify } from "jsonwebtoken";
import { NextRequest } from "next/server";

export async function changeRole(
  candidate: string,
  sponsor: string | null,
  role: string | null,
) {
  await supserver.auth.admin.updateUserById(candidate, {
    app_metadata: {
      role: role,
      sponsor: sponsor,
    },
  });
}

export async function getAccessGroup(accessName: string): Promise<string[]> {
  const { data, error } = await supserver.from("access_group").select("groups")
    .eq("access", accessName).single();
  return error ? [] : data.groups;
}

export async function extractUser(req: NextRequest) {
  try {
    const payload = verify(
      extractJWT(req),
      process.env.JWT_SECRET!,
    );

    if (typeof payload == "string") throw new Error();

    const res = await supserver.auth.admin.getUserById(payload.sub ?? "");
    if (res.error) throw new Error();
    return res.data.user;
  } catch {
    throw new CredentialError();
  }
}

export function extractJWT(req: NextRequest) {
  const temp = req.headers.get("Authorization");
  if (!temp) throw new CredentialError();
  return temp.split(" ")[1];
}
