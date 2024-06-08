import dynamic from "next/dynamic";
import {getUnpaid} from "./get-unpaid-action";
import currentSession from "@/current-session";

const DataView = dynamic(() => import("./data-view"));

export default async function DataLoad(props: {session: Awaited<ReturnType<typeof currentSession>>}) {
  const data = await getUnpaid(props.session);

  return (
    <DataView data={data} />
  );
}