import {Forbidden} from "@/components/forbidden";
import { authenticatedRouteInterceptor } from "@/helpers/authenticated-route-interceptor";
import {isForbidden} from "@/helpers/is-forbidden";
import dynamic from "next/dynamic";
import {redirect} from "next/navigation";

const Modal = dynamic(() => import("@/app/(authenticated)/trash/@modal/delete-forever/modal").then(mod => mod.Modal));

export default async function Page({searchParams}: any) {
  const session = await authenticatedRouteInterceptor(searchParams);

  if (await isForbidden(session.role, "TRASH_DELETE")) {
    return <Forbidden />;
  }

  if (!(await searchParams).url) redirect("/trash");

  return (
    <Modal url={(await searchParams).url} />
  );
}