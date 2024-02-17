import {prismaServer} from "@/helpers/db";
import {zodAddPayment} from "@/zods/zod-add-payment";
import {z} from "zod";

/**
 * Tambah payment gift berdasarkan inv id
 */
export default async function(props: z.infer<typeof zodAddPayment>) {
  await prismaServer.invitation_gift.create({
    data: props,
  });
}