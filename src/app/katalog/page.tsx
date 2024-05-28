import dynamic from "next/dynamic";
import getKatalogAction from "./get-katalog-action";
import currentSession from "@/current-session";

const Client = dynamic(() => import("./client"));

export default async function() {
  const session = await currentSession();
  const data = await getKatalogAction();
  return (
    <Client session={session} data={data}/>
  );
}