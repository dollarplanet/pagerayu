import currentSession from "@/current-session";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("@/app/(authenticated)/invitation/@modal/remove/modal"));

export default async function({searchParams}: any) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/");
  }
  
  if (!searchParams.url) redirect("/invitation");

  return (
    <Modal url={searchParams.url} />
  );
}