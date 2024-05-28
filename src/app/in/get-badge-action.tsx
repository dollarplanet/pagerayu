"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";

export async function getBadge() {
  const session = await currentSession();

  if (!session) return undefined;

  const unpaid = await prismaServer.invitation.count({
    where: {
      creator: session.user.email,
      status: {
        lt: 15,
      }
    },
  });
  const pendingInvoice = await prismaServer.invoicePending.count({
    where: {
      creator: session.user.email!,
    }
  });

  return {
    unpaid: unpaid,
    invoice: pendingInvoice,
    all: unpaid + pendingInvoice,
  };
}