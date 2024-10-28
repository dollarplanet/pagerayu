import {permissionEnum, roleEnum} from "@prisma/client";
import {prismaServer} from "./db";

export async function isForbidden(role: roleEnum, permission: permissionEnum) {
  const res = await prismaServer.rolePermission.count({
    where: {
      roleId: role,
      permissionId: permission,
    }
  });

  return res === 0;
}