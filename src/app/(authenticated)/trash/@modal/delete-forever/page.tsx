import currentSession from "@/current-session";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("@/app/(authenticated)/trash/@modal/delete-forever/modal"));

export default async function({searchParams}: any) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/");
  }

  if (!searchParams.url) redirect("/trash");

  return (
    <Modal url={searchParams.url} />
  );
}