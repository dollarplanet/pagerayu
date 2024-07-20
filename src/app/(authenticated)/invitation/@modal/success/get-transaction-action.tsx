import {prismaServer} from "@/helpers/db";

export default async function getTransactionAction(invoice: string) {
  return prismaServer.transactionSuccess.findFirst({
    where: {
      extId: invoice,
    },
    include: {
      items: true,
    }
  });
}

export type GetTransactionAction = Awaited<ReturnType<typeof getTransactionAction>>