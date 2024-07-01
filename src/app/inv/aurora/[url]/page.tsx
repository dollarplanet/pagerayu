import {redirect} from "next/navigation";
import {getFullInvitation} from "../../get-full-invitation";
import dynamic from "next/dynamic";
import currentSession from "@/current-session";

const Client = dynamic(() => import("./client"));

export default async function({params, searchParams}: any) {
  const session = await currentSession();
  const data = await getFullInvitation(params.url);

  // check theme are correct
  if(data.themeId != 1) {
    return redirect("/raise/forbidden");
  }

  // check session role if edit
  if(searchParams.edit == "on")
    if(!session || !["seller", "consumer"].includes(session.role)) {
      redirect("/raise/forbidden");
    }

  // check creator if edit
  if(searchParams.edit == "on") {
    if(!data) return redirect("/raise/forbidden");
    if(data.creator !== session?.id) return redirect("/raise/forbidden");
  }

  return (
    <Client data={data} edit={searchParams.edit == "on"} url={params.url} />
  );
}