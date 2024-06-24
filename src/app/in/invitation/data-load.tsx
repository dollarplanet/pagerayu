import currentSession from "@/current-session";
import getByCreatorAction from "./get-by-creator-action";
import dynamic from "next/dynamic";

const DataView = dynamic(() => import("./data-view"));

export default async function DataLoad(props: {query?: string, session?: Awaited<ReturnType<typeof currentSession>>}) {
  const data = await getByCreatorAction({
    cursor: 0,
    query: props.query,
    session: props.session,
  });

  return (
    <DataView query={props.query} {...data} />
  );
}