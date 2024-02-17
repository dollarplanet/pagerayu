// import {supclient} from "@/helpers/supabase-client";

// type GetInitation = {
//   creator: string,
//   start: number,
//   limit: number,
// };

// export async function getInvitationByCreator(props: GetInitation) {
//   const res = await supclient
//     .from("invitation")
//     .select("url, man, woman, status, created_at, id")
//     .eq("creator", props.creator)
//     .lte("status", 20)
//     .range(props.start, props.start + props.limit)
//     .order("status")
//     .order("created_at", {ascending: false});

//   return res;
// }

// export async function searchInvitationByCreator(props: GetInitation & {search: string}) {
//   const res = await supclient
//     .from("invitation")
//     .select("url, man, woman, status, created_at, id")
//     .eq("creator", props.creator)
//     .lte("status", 20)
//     .textSearch("url_man_woman", props.search)
//     .range(props.start, props.start + props.limit)
//     .order("status")
//     .order("created_at", {ascending: false});

//   return res;
// }

// export async function getTrashedInvitationByCreator(props: GetInitation) {
//   const res = await supclient
//     .from("invitation")
//     .select("url, man, woman, status, created_at, id")
//     .eq("creator", props.creator)
//     .gte("status", 35)
//     .lt("status", 40)
//     .range(props.start, props.start + props.limit)
//     .order("status")
//     .order("created_at", {ascending: false});

//   return res;
// }

// export async function searchTrashedInvitationByCreator(props: GetInitation & {search: string}) {
//   const res = await supclient
//     .from("invitation")
//     .select("url, man, woman, status, created_at, id")
//     .eq("creator", props.creator)
//     .gte("status", 35)
//     .lt("status", 40)
//     .textSearch("url_man_woman", props.search)
//     .range(props.start, props.start + props.limit)
//     .order("status")
//     .order("created_at", {ascending: false});

//   return res;
// }

// export async function getFullInvitation(id: number) {
//   const res = await supclient
//     .from("invitation_detail")
//     .select(`
//       *,
//       invitation(*),
//       invitation_story(*),
//       invitation_gift(*, payment(logo, name))
//     `)
//     .eq("inv_id", id)
//     .limit(1)
//     .single();

//   return res;
// }