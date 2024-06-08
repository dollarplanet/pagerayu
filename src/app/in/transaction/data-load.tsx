import currentSession from "@/current-session";
import getTransactionDataAction from "./get-transaction-data-action";
import dynamic from "next/dynamic";

const DataView = dynamic(() => import("./data-view"), {ssr: false});

export default async function DataLoad(props: {query?: string, session?: Awaited<ReturnType<typeof currentSession>>}) {
  const data = await getTransactionDataAction({
    cursor: 0,
    query: props.query,
    session: props.session,
  });

  return (
    <DataView {...data} query={props.query} />
  );
}