import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";

export default async function() {
  await prismaServer.invitation.deleteMany({
    where: {
      OR: [
        {
          status: STATUS.PAID,
          expiredAt: {
            lt: new Date(),
          },
        },
        {
          status: {
            lt: STATUS.PAID,
          },
          expiredAt: {
            lt: new Date((new Date()).getTime() - (86400000 * 7)),
          },
        },
        {
          trashedAt: {
            not: null,
            lt: new Date((new Date()).getTime() - (86400000 * 7)),
          },
        }
      ]
    },
  });
}