import {permissionEnum, roleEnum} from "@prisma/client";
import {prismaServer} from "./db";

export default async function(role: roleEnum, permission: permissionEnum) {
  const res = await prismaServer.rolePermission.count({
    where: {
      roleId: role,
      permissionId: permission,
    }
  });

  return res == 0;
}