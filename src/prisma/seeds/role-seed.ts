import {prismaServer} from "@/helpers/db";
import {roleEnum} from "@prisma/client";

export default async function() {
  for(const role of Object.values(roleEnum)) {
    await prismaServer.role.upsert({
      where: {
        id: role
      },
      update: {},
      create: {
        id: role,
      }
    });
  }
}