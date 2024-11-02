import dynamic from "next/dynamic";
import {getPageData} from "../../get-page-data";

const Client = dynamic(() => import("./client").then(mod => mod.Client));

export default async function Page({params, searchParams}: any) {
  const {data, edit, payments} = await getPageData(`cherry-blossom/${(await params).url}`, (await searchParams).edit === "on", (await params).url);

  return (
    <Client data={data} edit={edit ?? undefined} payments={payments} guestName={(await searchParams).for} />
  );
}