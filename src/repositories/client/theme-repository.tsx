import {supclient} from "@/helpers/supabase-client";

export async function getTheme() {
  const res = await supclient
    .from("theme")
    .select("id, name")
    .order("name");

  if (res.error || (res.data.length === 0)) throw new Error();

  return res.data;
}