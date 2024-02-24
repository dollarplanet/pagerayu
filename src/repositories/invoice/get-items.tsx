import {prismaServer} from "@/helpers/db";

/**
 * Ambil items dari invoice
 */
export default async function(invoiceId: string) {
  const res = await prismaServer.invoice_pending.findFirst({
    select: {
      items: true
    },
    where: {
      invoice_id: invoiceId,
    }
  });

  return res;
}