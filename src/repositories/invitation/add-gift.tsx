import {prismaServer} from "@/helpers/db";
import {zodAddPayment} from "@/zods/zod-add-payment";
import {z} from "zod";

/**
 * Menambahkan data pembayaran untuk undangan
 * @param props - Data pembayaran yang akan ditambahkan
 */

export default async function(props: z.infer<typeof zodAddPayment>) {
  await prismaServer.invitation_gift.create({
    data: props,
  });
}