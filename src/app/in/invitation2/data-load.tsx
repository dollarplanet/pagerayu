import DataView from "./data-view";
import getByCreatorAction from "./get-by-creator-action";

export default async function DataLoad(props: {query?: string}) {
  const data = await getByCreatorAction({
    cursor: 0,
    query: props.query,
  });

  return (
    <DataView query={props.query} {...data} />
  );
}