import {prismaServer} from "@/helpers/db";

/**
 * Ambil opsi payment
 */
export default async function() {
  const res = await prismaServer.payment.findMany();

  return res;
}