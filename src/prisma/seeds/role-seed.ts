import {prismaServer} from "@/helpers/db";
import {roleEnum} from "@prisma/client";

export async function roleSeed() {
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