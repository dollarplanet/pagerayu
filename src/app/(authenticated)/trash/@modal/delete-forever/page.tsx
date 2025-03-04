import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("@/app/(authenticated)/trash/@modal/delete-forever/modal").then(mod => mod.Modal));

export default async function Page({searchParams}: any) {
  if (!(await searchParams).url) redirect("/trash");

  return (
    <Modal url={(await searchParams).url} />
  );
}