import {supclient} from "@/helpers/supabase-client";

export type GetInvitationData = {
  created_at: string;
  creator: string;
  expired_at: string;
  expired_checked: boolean | null;
  id: number;
  man: string | null;
  status: number;
  theme_id: number;
  trashed_at: string | null;
  updated_at: string;
  url: string;
  woman: string | null;
};

type GetInitation = {
  creator: string,
  start: number,
  limit: number,
};

export async function getInvitationByCreator(props: GetInitation) {
  const res = await supclient
    .from("invitation")
    .select("*")
    .eq("creator", props.creator)
    .range(props.start, props.start + props.limit)
    .order("status", {ascending: true})
    .order("created_at", {ascending: false});

  return res;
}