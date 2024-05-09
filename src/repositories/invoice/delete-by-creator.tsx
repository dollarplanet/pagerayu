import {prismaServer} from "@/helpers/db";

/**
 * Pindah semua invoice pending dari creator ke disable 
 */
export default async function(creator: string, reason?: string) {
  await prismaServer.$transaction(async (tr) => {
    const res = await tr.invoicePending.delete({
      where: {
        creator: creator,
      },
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
        reason: reason ?? "Pembuatan invoice baru",
      }
    });
  });
}