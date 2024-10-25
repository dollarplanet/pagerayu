import {prismaServer} from "@/helpers/db";
import {permissionEnum} from "@prisma/client";

export async function permissionSeed() {
  for(const permission of Object.values(permissionEnum)) {
    await prismaServer.permission.upsert({
      where: {
        id: permission
      },
      update: {},
      create: {
        id: permission,
      }
    });
  }
}