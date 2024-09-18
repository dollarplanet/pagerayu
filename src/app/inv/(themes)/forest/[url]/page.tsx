import {notFound} from "next/navigation";
import getFullInvitationAction from "../../../actions/get-full-invitation-action";
import dynamic from "next/dynamic";
import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";
import isAllowed from "@/helpers/is-allowed";

const Client = dynamic(() => import("./client"));

export default async function({params, searchParams}: any) {
  const session = await currentSession();
  const data = await getFullInvitationAction(`forest/${params.url}`, searchParams.edit == "on");
  const edit = (searchParams.edit == "on") && session && (await isAllowed(session.role, "INVITATION_EDIT")) && (data.creator === session?.id);
  const payments = edit ? await prismaServer.payment.findMany() : undefined;

  if(!data) return notFound();

  return (
    <Client data={data} edit={edit ?? undefined} payments={payments} guestName={searchParams.for} />
  );
}