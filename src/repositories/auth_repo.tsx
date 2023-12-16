import {supserver} from "@/helpers/supabase_server";

export async function changeRole(candidate: string, sponsor: string | null, role: string | null) {
  await supserver.auth.admin.updateUserById(candidate, {
    app_metadata: {
      role: role,
      sponsor: sponsor,
    },
  });
}

export async function getAccessGroup(accessName: string): Promise<string[]> {
  const {data, error} = await supserver.from("access_group").select("groups").eq("access", accessName).single();
  return error ? [] : data.groups;
}
