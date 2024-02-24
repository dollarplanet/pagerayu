import {prismaServer} from "@/helpers/db";

/**
 * Pindah semua invoice pending dari creator ke disable 
 */
export default async function(creator: string, reason?: string) {
  await prismaServer.$transaction(async (tr) => {
    const res = await tr.invoice_pending.delete({
      where: {
        creator: creator,
      },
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
        reason: reason ?? "Pembuatan invoice baru",
      }
    });
  });
}