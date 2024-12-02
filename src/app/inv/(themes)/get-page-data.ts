import { currentSession } from "@/helpers/current-session";
import { FullInvitation, getFullInvitationAction } from "../actions/get-full-invitation-action";
import { isAllowed } from "@/helpers/is-allowed";
import { prismaServer } from "@/helpers/db";
import { notFound, redirect } from "next/navigation";
import { getSampleInvitationAction } from "../actions/get-sample-invitation-action";

export async function getPageData(fullUrl: string, isEdit: boolean, sureUrl: string) {
  const session = await currentSession();
  const isSample = sureUrl === "sample";
  const data: FullInvitation | undefined | null = isSample ? await getSampleInvitationAction(fullUrl) : await getFullInvitationAction(fullUrl, isEdit);

  if (!data) {
    notFound();
  }

  const edit = isEdit && session && (await isAllowed(session.role, "INVITATION_EDIT")) && (data.creator === session?.id) && !isSample;
  const payments = edit ? await prismaServer.payment.findMany({
    orderBy: {
      score: "desc",
    },
  }) : undefined;

  if (!edit && data.trashedAt) {
    notFound();
  }

  if (!edit && data.expiredAt && (data.expiredAt < new Date()) && !isSample) {
    redirect("/raise/expired");
  }

  return {
    data,
    edit,
    payments
  };
}