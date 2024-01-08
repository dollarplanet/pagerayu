import {supclient} from "@/helpers/supabase-client";

export type GetInvitationData = {
  created_at: string;
  man: string | null;
  status: number;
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
    .select("url, man, woman, status, created_at")
    .eq("creator", props.creator)
    .lte("status", 20)
    .range(props.start, props.start + props.limit)
    .order("status", {ascending: true})
    .order("created_at", {ascending: false});

  return res;
}

export async function searchInvitationByCreator(props: GetInitation & {search: string}) {
  const res = await supclient
    .from("invitation")
    .select("url, man, woman, status, created_at")
    .eq("creator", props.creator)
    .lte("status", 20)
    .textSearch("url_man_woman", props.search)
    .range(props.start, props.start + props.limit)
    .order("status", {ascending: true})
    .order("created_at", {ascending: false});

  return res;
}