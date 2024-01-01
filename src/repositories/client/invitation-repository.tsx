import {supclient} from "@/helpers/supabase-client";

export async function getInvitation(url: string) {
  const {data, error} = await supclient
    .from("invitation")
    .select("*")
    .eq("url", url)
    .limit(1)
    .single();

  if (error) throw new Error();

  return data;
}