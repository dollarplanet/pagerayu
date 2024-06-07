import {getUnpaid} from "./get-unpaid-action";
import DataView from "./data-view";

export default async function DataLoad(props: {email: string}) {
  const data = await getUnpaid(props.email);

  return (
    <DataView data={data} />
  );
}