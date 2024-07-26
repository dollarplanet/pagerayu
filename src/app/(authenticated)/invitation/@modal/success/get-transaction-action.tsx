import {prismaServer} from "@/helpers/db";

export default async function getTransactionAction(orderId: string) {
  return prismaServer.transactionSuccess.findFirst({
    where: {
      orderId: orderId,
    },
    include: {
      items: true,
    }
  });
}

export type GetTransactionAction = Awaited<ReturnType<typeof getTransactionAction>>