import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";

export default async function() {
  await prismaServer.invitation.updateMany(
    {
      where: {
        status: STATUS.PAID,
        expiredAt: {
          lt: new Date(),
        },
      },
      data: {
        status: STATUS.PAIDEXPIRED,
        updatedAt: new Date(),
      },
    },
  );
}