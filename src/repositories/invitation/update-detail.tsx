import {prismaServer} from "@/helpers/db";
import {zodDetail} from "@/zods/zod-invitation-detail";
import {z} from "zod";

/**
 * Update detail undangan
 */
export default async function(data: z.infer<typeof zodDetail>) {
  await prismaServer.invitationDetail.update({
    data: data,
    where: {
      invId: data.invId,
    }
  });
}