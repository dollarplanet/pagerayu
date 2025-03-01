import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("@/app/(authenticated)/invitation/@modal/remove/modal").then(mod => mod.Modal));

export default async function Page({searchParams}: any) {
  if (!(await searchParams).url) redirect("/invitation");

  return (
    <Modal url={(await searchParams).url} />
  );
}