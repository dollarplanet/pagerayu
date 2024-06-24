import currentSession from "@/current-session";
import {delay} from "@/helpers/utils";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("@/app/in/trash/@modal/restore/modal"));

export default async function({searchParams}: any) {
  const session = await currentSession();
  if(!session || !["seller", "consumer"].includes(session.role)) {
    redirect("/raise/forbidden");
  }

  await delay(3000);

  return (
    <Modal url={searchParams.url} />
  );
}