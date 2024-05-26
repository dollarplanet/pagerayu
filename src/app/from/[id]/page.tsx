import {redirect} from "next/navigation";
import dynamic from "next/dynamic";
import {getFullInvitation} from "./get-full-invitation";

const Client = dynamic(() => import("./client"));

export default async function({params}: {params: any}) {
  const data = await getFullInvitation(params.id);

  if(!data) return redirect("/raise/forbidden");

  return (
    <Client url={params.id} data={data} />
  );
}