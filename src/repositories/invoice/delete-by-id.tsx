import {prismaServer} from "@/helpers/db";

/**
 * Pindah satu invoice ke disable dengan alasan
 */
export default async function(invoiceId: string, reason?: string) {
  try {
    await prismaServer.$transaction(async (tr) => {
      const res = await tr.invoicePending.delete({
        where: {
          invoiceId: invoiceId,
        }
      });

      await tr.invoiceFail.create({
        data: {
          customer: res.customer,
          creator: res.creator,
          expiredAt: res.expiredAt,
          externalId: res.externalId,
          invoiceId: res.invoiceId,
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