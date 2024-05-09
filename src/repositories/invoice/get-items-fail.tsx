import {prismaServer} from "@/helpers/db";

/**
 * Ambil items dari invoice
 */
export default async function(invoiceId: string) {
  const res = await prismaServer.invoiceFail.findFirst({
    select: {
      items: true
    },
    where: {
      invoiceId: invoiceId,
    }
  });

  return res;
}