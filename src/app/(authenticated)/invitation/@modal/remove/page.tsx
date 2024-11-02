import {currentSession} from "@/helpers/current-session";
import {isForbidden} from "@/helpers/is-forbidden";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("@/app/(authenticated)/invitation/@modal/remove/modal").then(mod => mod.Modal));

export default async function Page({searchParams}: any) {
  const session = await currentSession();

  if(!session) {
    redirect("/");
  }

  if (await isForbidden(session.role, "INVITATION_DELETE")) {
    redirect("/invitation");
  }
  
  if (!(await searchParams).url) redirect("/invitation");

  return (
    <Modal url={(await searchParams).url} />
  );
}