import {getByCreatorAction} from "./get-by-creator-action";
import dynamic from "next/dynamic";

const DataView = dynamic(() => import("./data-view"));

export default async function DataLoad(props: {query?: string}) {
  const data = await getByCreatorAction({
    cursor: 0,
    query: props.query,
  });

  return (
    <DataView query={props.query} {...data} />
  );
}