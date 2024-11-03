import {getTransactionDataAction} from "./get-transaction-data-action";
import dynamic from "next/dynamic";

const DataView = dynamic(() => import("./data-view").then(mod => mod.DataView));

export default async function DataLoad(props: {query?: string}) {
  const data = await getTransactionDataAction({
    cursor: 0,
    query: props.query,
  });

  return (
    <DataView {...data} query={props.query} />
  );
}