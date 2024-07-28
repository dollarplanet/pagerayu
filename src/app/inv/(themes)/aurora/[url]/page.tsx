import {notFound, redirect} from "next/navigation";
import getFullInvitationAction from "../../../actions/get-full-invitation-action";
import dynamic from "next/dynamic";
import currentSession from "@/current-session";
import {payment} from "@prisma/client";
import {prismaServer} from "@/helpers/db";

const Client = dynamic(() => import("./client"));

export default async function({params, searchParams}: any) {
  const session = await currentSession();
  const data = await getFullInvitationAction(`aurora/${params.url}`, searchParams.edit == "on");
  let payments = undefined as payment[] | undefined;

  if(!data) return notFound();

  if(searchParams.edit == "on") {
    // check session role if edit
    if(!session || !["seller", "consumer"].includes(session.role)) {
      redirect("/raise/forbidden");
    }

    // check creator if edit
    if(data.creator !== session?.id) return redirect("/raise/forbidden");

    // get payments
    payments = await prismaServer.payment.findMany();
  }

  return (
    <Client data={data} edit={searchParams.edit == "on"} payments={payments} />
  );
}