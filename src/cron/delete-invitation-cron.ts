import {prismaServer} from "@/helpers/db";
import {STATUS} from "@/helpers/status";
import {oneDay} from "@/helpers/utils";
import {rm} from "fs/promises";
import path from "path";

export async function deleteInvitationCron() {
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
            lt: new Date((new Date()).getTime() - (oneDay * 7)),
          },
        },
        {
          trashedAt: {
            not: null,
            lt: new Date((new Date()).getTime() - (oneDay * 7)),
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

      // delete images
      await rm(path.join(process.env.PHOTO_PATH!, inv.url.replace("/", "_")), {recursive: true, force: true});
    });
  }
}