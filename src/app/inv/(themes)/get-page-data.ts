import {currentSession} from "@/helpers/current-session";
import {getFullInvitationAction} from "../actions/get-full-invitation-action";
import {isAllowed} from "@/helpers/is-allowed";
import {prismaServer} from "@/helpers/db";
import {notFound, redirect} from "next/navigation";

export async function getPageData(fullUrl: string, isEdit: boolean) {
  const session = await currentSession();
  const data = await getFullInvitationAction(fullUrl, isEdit);

  if(!data) {
    notFound();
  }

  const edit = isEdit && session && (await isAllowed(session.role, "INVITATION_EDIT")) && (data.creator === session?.id);
  const payments = edit ? await prismaServer.payment.findMany({
    orderBy: {
      score: "desc",
    },
  }) : undefined;

  if(!edit && data.expiredAt && (data.expiredAt < new Date())) {
    redirect("/raise/expired");
  }


  return {
    data,
    edit,
    payments
  };
}