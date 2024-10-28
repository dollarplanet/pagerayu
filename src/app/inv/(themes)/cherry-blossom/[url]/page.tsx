import dynamic from "next/dynamic";
import {getPageData} from "../../get-page-data";

const Client = dynamic(() => import("./client").then(mod => mod.Client));

export default async function Page({params, searchParams}: any) {
  const {data, edit, payments} = await getPageData(`cherry-blossom/${params.url}`, searchParams.edit === "on", params.url);

  return (
    <Client data={data} edit={edit ?? undefined} payments={payments} guestName={searchParams.for} />
  );
}