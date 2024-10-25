import dynamic from "next/dynamic";
import {getKatalogAction} from "./get-katalog-action";
import {currentSession} from "@/helpers/current-session";

const Client = dynamic(() => import("./client").then(mod => mod.Client));

export default async function Page() {
  const session = await currentSession();
  const data = await getKatalogAction();
  return (
    <Client session={session} data={data}/>
  );
}