import {prismaServer} from "@/helpers/db";
import {zodDetail} from "@/zods/zod-invitation-detail";
import {z} from "zod";

/**
 * Update detail undangan
 */
export default async function(data: z.infer<typeof zodDetail>) {
  await prismaServer.invitation_detail.update({
    data: data,
    where: {
      inv_id: data.inv_id,
    }
  });
}