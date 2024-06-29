import {prismaServer} from "@/helpers/db";

export default async function getTransactionAction(invoice: string) {
  return prismaServer.invoiceSuccess.findFirst({
    where: {
      externalId: invoice,
    },
  });
}

export type GetTransactionAction = Awaited<ReturnType<typeof getTransactionAction>>