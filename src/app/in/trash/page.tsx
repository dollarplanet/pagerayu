// import {ServerAuthValidate} from "@/components/server-auth-validate";
// import dynamic from 'next/dynamic';

import {redirect} from "next/navigation";

// const Client = dynamic(() => import("./client"));

// export default async function() {
//   return await ServerAuthValidate(<Client />);
// }

export default function() {
  return redirect("/raise/forbidden");
}