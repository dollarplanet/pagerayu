import currentSession from "@/current-session";
import getByCreatorAction from "./get-by-creator-action";
import dynamic from "next/dynamic";
import {delay} from "@/helpers/utils";

const DataView = dynamic(() => import("./data-view"));

export default async function DataLoad(props: {query?: string, session?: Awaited<ReturnType<typeof currentSession>>}) {
  const data = await getByCreatorAction({
    cursor: 0,
    query: props.query,
    session: props.session,
  });

  await delay(3000);

  return (
    <DataView query={props.query} {...data} />
  );
}