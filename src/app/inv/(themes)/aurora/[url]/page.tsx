import {redirect} from "next/navigation";
import getFullInvitation from "../../../actions/full-invitation-action";
import dynamic from "next/dynamic";
import currentSession from "@/current-session";
import {payment} from "@prisma/client";
import {prismaServer} from "@/helpers/db";

const Client = dynamic(() => import("./client"));

export default async function({params, searchParams}: any) {
  const session = await currentSession();
  const data = await getFullInvitation(params.url);
  let payments = undefined as payment[] | undefined;

  // check theme are correct
  if(data.themeId != 1) {
    return redirect("/raise/forbidden");
  }

  if(searchParams.edit == "on") {
    // check session role if edit
    if(!session || !["seller", "consumer"].includes(session.role)) {
      redirect("/raise/forbidden");
    }

    // check creator if edit
    if(!data) return redirect("/raise/forbidden");
    if(data.creator !== session?.id) return redirect("/raise/forbidden");

    // get payments
    payments = await prismaServer.payment.findMany();
  }

  return (
    <Client data={data} edit={searchParams.edit == "on"} payments={payments}/>
  );
}