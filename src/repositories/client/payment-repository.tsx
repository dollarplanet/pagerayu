// import {supclient} from "@/helpers/supabase-client";

// export async function getPayment() {
//   const res = await supclient
//     .from("payment")
//     .select("id, name")
//     .order("name");

//   if (res.error || res.data.length === 0) throw new Error();

//   return res.data;
// }