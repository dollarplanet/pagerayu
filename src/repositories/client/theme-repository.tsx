import {supclient} from "@/helpers/supabase-client";

export type ThemeData = {
  id: number;
  name: string | null;
}

export async function getTheme(): Promise<ThemeData[]> {
  const res = await supclient
    .from("theme")
    .select("id, name")
    .order("name");

  if (res.error || (res.data.length === 0)) throw new Error();

  return res.data;
}