import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";

export default async function() {
  const invs = await prismaServer.invitation.findMany({
    select: {
      id: true,
      url: true,
    },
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

  for (const inv of invs) {
    await prismaServer.$transaction(async (trs) => {
      // delete from db
      await trs.invitation.delete({
        where: {
          id: inv.id
        }
      });

      // delete from gallery

      // delete from story
    });
  }
}