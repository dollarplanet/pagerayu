import {prismaServer} from "@/helpers/db";
import {permissionEnum, roleEnum} from "@prisma/client";

const rolePermissions: {id: number, roleId: roleEnum, permissionId: permissionEnum}[] = [
  {id: 1, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.INVITATION_VIEW},
  {id: 2, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.INVITATION_CREATE},
  {id: 3, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.INVITATION_DELETE},
  {id: 4, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.INVITATION_EDIT},
  {id: 5, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.CHECKOUT_VIEW},
  {id: 6, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.CHECKOUT_PROCESS},
  {id: 7, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.TRANSACTION_VIEW},
  {id: 8, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.TRASH_VIEW},
  {id: 9, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.TRASH_RESTORE},
  {id: 10, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.TRASH_DELETE},
  {id: 11, roleId: roleEnum.SELLER, permissionId: permissionEnum.INVITATION_VIEW},
  {id: 12, roleId: roleEnum.SELLER, permissionId: permissionEnum.INVITATION_CREATE},
  {id: 13, roleId: roleEnum.SELLER, permissionId: permissionEnum.INVITATION_DELETE},
  {id: 14, roleId: roleEnum.SELLER, permissionId: permissionEnum.INVITATION_EDIT},
  {id: 15, roleId: roleEnum.SELLER, permissionId: permissionEnum.CHECKOUT_VIEW},
  {id: 16, roleId: roleEnum.SELLER, permissionId: permissionEnum.CHECKOUT_PROCESS},
  {id: 17, roleId: roleEnum.SELLER, permissionId: permissionEnum.CHECKOUT_VOUCHER},
  {id: 18, roleId: roleEnum.SELLER, permissionId: permissionEnum.TRANSACTION_VIEW},
  {id: 19, roleId: roleEnum.SELLER, permissionId: permissionEnum.TRASH_VIEW},
  {id: 20, roleId: roleEnum.SELLER, permissionId: permissionEnum.TRASH_RESTORE},
  {id: 21, roleId: roleEnum.SELLER, permissionId: permissionEnum.TRASH_DELETE},
  {id: 22, roleId: roleEnum.ADMIN, permissionId: permissionEnum.SELLER_ADD},
  {id: 23, roleId: roleEnum.ADMIN, permissionId: permissionEnum.SELLER_DELETE},
  {id: 24, roleId: roleEnum.ADMIN, permissionId: permissionEnum.SELLER_VIEW},
  {id: 25, roleId: roleEnum.ADMIN, permissionId: permissionEnum.INVITATION_VIEW},
  {id: 26, roleId: roleEnum.CONSUMER, permissionId: permissionEnum.TRANSACTION_CANCEL},
  {id: 27, roleId: roleEnum.SELLER, permissionId: permissionEnum.TRANSACTION_CANCEL},
  {id: 28, roleId: roleEnum.SELLER, permissionId: permissionEnum.PROFILE_UPDATE},
];


export async function rolePermissionSeed() {
  for(const rolePermission of rolePermissions) {
    await prismaServer.rolePermission.upsert({
      where: {
        id: rolePermission.id,
      },
      update: {},
      create: rolePermission,
    });
  }
}