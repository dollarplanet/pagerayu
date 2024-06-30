import {redirect} from "next/navigation";
import dynamic from "next/dynamic";
import {getFullInvitation} from "./get-full-invitation";
import currentSession from "@/current-session";

const Client = dynamic(() => import("./client"));

export default async function({params}: {params: any}) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  const data = await getFullInvitation(params.url);

  if(!data) return redirect("/raise/forbidden");
  if(data.creator !== session.id) return redirect("/raise/forbidden");

  return (
    <Client url={params.url} data={data} />
  );
}