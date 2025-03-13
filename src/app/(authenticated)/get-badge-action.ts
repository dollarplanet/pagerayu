"use server";

import { currentSession } from "@/helpers/current-session";
import { prismaServer } from "@/helpers/db";
import { STATUS } from "@/helpers/status";

export async function getBadge() {
  const session = await currentSession();

  if (!session) return undefined;

  // Get User
  const user = await prismaServer.user.findUniqueOrThrow({
    where: {
      email: session.email,
    },
    select: {
      id: true,
    }
  });

  const unpaid = await prismaServer.invitation.count({
    where: {
      creator: user.id,
      status: {
        lt: STATUS.PAID,
        gte: STATUS.UNPAID,
      },
      trashedAt: null,
    },
  });

  const pending = await prismaServer.transactionPending.count({
    where: {
      creator: user.id,
    }
  });

  return {
    unpaid: unpaid,
    pending: pending,
  };
}