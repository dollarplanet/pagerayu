import { currentSession } from "@/helpers/current-session";
import { FullInvitation, getFullInvitationAction } from "../actions/get-full-invitation-action";
import { isAllowed } from "@/helpers/is-allowed";
import { prismaServer } from "@/helpers/db";
import { notFound, redirect } from "next/navigation";
import { getSampleInvitationAction } from "../actions/get-sample-invitation-action";
import dayjs from "dayjs";

export async function getPageData(fullUrl: string, isEdit: boolean, sureUrl: string) {
  const session = await currentSession();
  const isSample = sureUrl === "sample";
  const data: FullInvitation | undefined | null = isSample
    ? await getSampleInvitationAction(fullUrl)
    : await getFullInvitationAction(fullUrl, isEdit);

  if (!data) {
    notFound();
  }

  const editAllowed = session && await isAllowed(session.role, "INVITATION_EDIT");
  const isCreator = session && (data.creator === session.id);
  const onEdit = isEdit && session && editAllowed && isCreator && !isSample;

  const payments = onEdit ? await prismaServer.payment.findMany({
    orderBy: {
      score: "desc",
    },
  }) : undefined;

  if (!onEdit && data.trashedAt) {
    notFound();
  }

  const isExpired = !onEdit && !isSample && dayjs().isAfter(data.expiredAt);

  if (isExpired) {
    redirect("/raise/expired");
  }

  return {
    data,
    edit: onEdit,
    payments
  };
}