"use server";

import currentSession from "@/current-session";
import {prismaServer} from "@/helpers/db";

export async function getBadge() {
  const session = await currentSession();

  if(!session) return undefined;

  // Get User
  const user = await prismaServer.user.findUniqueOrThrow({
    where: {
      email: session.user.email!,
    },
    select: {
      id: true,
    }
  });

  const unpaid = await prismaServer.invitation.count({
    where: {
      creator: user.id,
      status: {
        lt: 15,
      }
    },
  });
  const pendingInvoice = await prismaServer.invoicePending.count({
    where: {
      creator: user.id,
    }
  });

  return {
    unpaid: unpaid,
    invoice: pendingInvoice,
    all: unpaid + pendingInvoice,
  };
}