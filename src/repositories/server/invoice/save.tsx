import {prismaServer} from "@/helpers/db";

type InvoiceData = {
  items: any,
  creator: string,
  customer: string,
  external_id: string,
  invoice_id?: string,
  price: number | bigint | null | undefined,
  url: string,
  expired_at: Date,
};

/**
 * Simpan invoice ke pending status
 */
export default async function(data: InvoiceData) {
  return await prismaServer.invoice_pending.create({
    data: {
      creator: data.creator,
      customer: data.customer,
      external_id: data.external_id,
      invoice_id: data.invoice_id,
      items: data.items,
      price: data.price,
      url: data.url,
      expired_at: data.expired_at,
    },
  });
}