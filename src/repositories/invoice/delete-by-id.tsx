import {prismaServer} from "@/helpers/db";

/**
 * Pindah satu invoice ke disable dengan alasan
 */
export default async function(invoiceId: string, reason?: string) {
  try {
    await prismaServer.$transaction(async (tr) => {
      const res = await tr.invoice_pending.delete({
        where: {
          invoice_id: invoiceId,
        }
      });

      await tr.invoice_fail.create({
        data: {
          customer: res.customer,
          creator: res.creator,
          expired_at: res.expired_at,
          external_id: res.external_id,
          invoice_id: res.invoice_id,
          items: res.items as any,
          price: res.price,
          url: res.url,
          reason: reason ?? "Kadaluarsa",
        }
      });
    });
  } catch {
    return;
  }
}