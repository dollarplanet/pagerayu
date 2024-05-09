import {prismaServer} from "@/helpers/db";

type InvoiceData = {
  items: any,
  creator: string,
  customer: string,
  externalId: string,
  invoiceId?: string,
  price: number | null | undefined,
  url: string,
  expiredAt: Date,
};

/**
 * Simpan invoice ke pending status
 */
export default async function(data: InvoiceData) {
  return await prismaServer.invoicePending.create({
    data: {
      creator: data.creator,
      customer: data.customer,
      externalId: data.externalId,
      invoiceId: data.invoiceId,
      items: data.items,
      price: data.price,
      url: data.url,
      expiredAt: data.expiredAt,
    },
  });
}