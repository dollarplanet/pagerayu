import {supserver} from "@/helpers/supabase-server";

export async function invitationExist(url: string) {
  const {count, error} = await supserver
    .from("inv")
    .select("*", {count: "exact", head: true})
    .eq("url", url);

  if (error) throw new Error(error.message);

  return (count ?? 0) > 0;
}

export async function isFirstInvitation(url: string, creator: string) {
  const {count, error} = await supserver
    .from("inv")
    .select("*", {count: "exact", head: true})
    .eq("creator", creator);

  if (error) throw new Error(error.message);

  return (count ?? 0) == 0;
}