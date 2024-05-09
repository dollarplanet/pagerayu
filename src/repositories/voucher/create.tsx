import {prismaServer} from "@/helpers/db";

/**
 * Buat voucher untuk satu seller
 */
export default async function(seller: string) {
  try {
    await prismaServer.voucherActive.create({
      data: {
        seller: seller,
      }
    });
  } catch(err) {
    return;
  }
}