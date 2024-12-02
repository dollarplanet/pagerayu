import { authenticatedRouteInterceptor } from "@/helpers/authenticated-route-interceptor";
import {isForbidden} from "@/helpers/is-forbidden";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("@/app/(authenticated)/transaction/@modal/cancel/modal").then(mod => mod.Modal));

export default async function Page({searchParams}: any) {
  const session = await authenticatedRouteInterceptor(searchParams);

  if (await isForbidden(session.role, "TRANSACTION_CANCEL")) {
    redirect("/raise/forbidden");
  }

  return (
    <Modal />
  );
}