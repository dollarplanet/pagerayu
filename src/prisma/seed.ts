import { prismaServer } from "@/helpers/db";
import {permissionEnum, roleEnum} from "@prisma/client";

async function main() {
  // PAYMENT
  await prismaServer.payment.upsert({
    where: {
      id: 1
    },
    update: {},
    create: {
      id: 1,
      logo: "/payments/anz.png",
      name: "ANZ",
    }
  });

  await prismaServer.payment.upsert({
    where: {
      id: 2
    },
    update: {},
    create: {
      id: 2,
      logo: "/payments/applepay.png",
      name: "Apple Pay",
    }
  });

  await prismaServer.payment.upsert({
    where: {
      id: 3
    },
    update: {},
    create: {
      id: 3,
      logo: "/payments/bca.png",
      name: "BCA",
      score: 100,
    }
  });

  await prismaServer.payment.upsert({
    where: {
      id: 4
    },
    update: {},
    create: {
      id: 4,
      logo: "/payments/bjb.png",
      name: "BJB",
    }
  });

  await prismaServer.payment.upsert({
    where: {
      id: 5
    },
    update: {},
    create: {
      id: 5,
      logo: "/payments/bluepay.png",
      name: "BluePay",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 6
    },
    update: {},
    create: {
      id: 6,
      logo: "/payments/bni.png",
      name: "BNI",
      score: 99,
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 7
    },
    update: {},
    create: {
      id: 7,
      logo: "/payments/bri.png",
      name: "BRI",
      score: 98,
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 8
    },
    update: {},
    create: {
      id: 8,
      logo: "/payments/bsi.png",
      name: "BSI",
      score: 96,
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 9
    },
    update: {},
    create: {
      id: 9,
      logo: "/payments/btn.png",
      name: "BTN",
      score: 95,
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 10
    },
    update: {},
    create: {
      id: 10,
      logo: "/payments/bukopin.png",
      name: "Bukopin",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 11
    },
    update: {},
    create: {
      id: 11,
      logo: "/payments/cashbac.png",
      name: "Cashbac",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 12
    },
    update: {},
    create: {
      id: 12,
      logo: "/payments/cashlez.png",
      name: "Cashlez",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 13
    },
    update: {},
    create: {
      id: 13,
      logo: "/payments/cimb.png",
      name: "CIMB Niaga",
      score: 94,
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 14
    },
    update: {},
    create: {
      id: 14,
      logo: "/payments/citi.png",
      name: "Citi",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 15
    },
    update: {},
    create: {
      id: 15,
      logo: "/payments/dana.png",
      name: "Dana",
      score: 93,
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 16
    },
    update: {},
    create: {
      id: 16,
      logo: "/payments/danamon.png",
      name: "Danamon",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 17
    },
    update: {},
    create: {
      id: 17,
      logo: "/payments/digibank.png",
      name: "Digibank",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 18
    },
    update: {},
    create: {
      id: 18,
      logo: "/payments/flip.png",
      name: "Flip",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 19
    },
    update: {},
    create: {
      id: 19,
      logo: "/payments/gopay.png",
      name: "GoPay",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 20
    },
    update: {},
    create: {
      id: 20,
      logo: "/payments/gpay.png",
      name: "Google Pay",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 21
    },
    update: {},
    create: {
      id: 21,
      logo: "/payments/hsbc.png",
      name: "HSBC",
    }
  });
    
  await prismaServer.payment.upsert({
    where: {
      id: 22
    },
    update: {},
    create: {
      id: 22,
      logo: "/payments/jago.png",
      name: "Jago",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 23
    },
    update: {},
    create: {
      id: 23,
      logo: "/payments/jenius.png",
      name: "Jenius",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 24
    },
    update: {},
    create: {
      id: 24,
      logo: "/payments/kudo.png",
      name: "Kudo",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 25
    },
    update: {},
    create: {
      id: 25,
      logo: "/payments/linkaja.png",
      name: "LinkAja",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 26
    },
    update: {},
    create: {
      id: 26,
      logo: "/payments/mandiri.png",
      name: "Mandiri",
      score: 97,
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 27
    },
    update: {},
    create: {
      id: 27,
      logo: "/payments/maybank.png",
      name: "Maybank",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 28
    },
    update: {},
    create: {
      id: 28,
      logo: "/payments/mega.png",
      name: "Mega",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 29
    },
    update: {},
    create: {
      id: 29,
      logo: "/payments/ocbc.png",
      name: "OCBC",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 30
    },
    update: {},
    create: {
      id: 30,
      logo: "/payments/ovo.png",
      name: "OVO",
      score: 92,
    }
  });
    
  await prismaServer.payment.upsert({
    where: {
      id: 31
    },
    update: {},
    create: {
      id: 31,
      logo: "/payments/panin.png",
      name: "Panin",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 32
    },
    update: {},
    create: {
      id: 32,
      logo: "/payments/payfazz.png",
      name: "Payfazz",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 33
    },
    update: {},
    create: {
      id: 33,
      logo: "/payments/paytren.png",
      name: "Paytren",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 34
    },
    update: {},
    create: {
      id: 34,
      logo: "/payments/paypro.png",
      name: "PayPro",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 35
    },
    update: {},
    create: {
      id: 35,
      logo: "/payments/paytren.png",
      name: "Paytren",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 36
    },
    update: {},
    create: {
      id: 36,
      logo: "/payments/permata.png",
      name: "Permata",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 37
    },
    update: {},
    create: {
      id: 37,
      logo: "/payments/shopeepay.png",
      name: "ShopeePay",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 38
    },
    update: {},
    create: {
      id: 38,
      logo: "/payments/standard_chartered.png",
      name: "Standard Chartered",
    }
  });  
  
  await prismaServer.payment.upsert({
    where: {
      id: 39
    },
    update: {},
    create: {
      id: 39,
      logo: "/payments/uangku.png",
      name: "UangKu",
    }
  });
  
  await prismaServer.payment.upsert({
    where: {
      id: 40
    },
    update: {},
    create: {
      id: 40,
      logo: "/payments/uob.png",
      name: "UOB",
    }
  });


  // PERMISSION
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


  // ROLE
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

  // ROLE PERMISSION
  await prismaServer.rolePermission.upsert({
    where: {
      id: 1,
    },
    update: {},
    create: {
      id: 1,
      roleId: roleEnum.CONSUMER,
      permissionId: permissionEnum.INVITATION_VIEW,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 2,
    },
    update: {},
    create: {
      id: 2,
      roleId: roleEnum.CONSUMER,
      permissionId: permissionEnum.INVITATION_CREATE,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 3,
    },
    update: {},
    create: {
      id: 3,
      roleId: roleEnum.CONSUMER,
      permissionId: permissionEnum.INVITATION_DELETE,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 4,
    },
    update: {},
    create: {
      id: 4,
      roleId: roleEnum.CONSUMER,
      permissionId: permissionEnum.INVITATION_EDIT,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 5,
    },
    update: {},
    create: {
      id: 5,
      roleId: roleEnum.CONSUMER,
      permissionId: permissionEnum.CHECKOUT_VIEW,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 6,
    },
    update: {},
    create: {
      id: 6,
      roleId: roleEnum.CONSUMER,
      permissionId: permissionEnum.CHECKOUT_PROCESS,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 7,
    },
    update: {},
    create: {
      id: 7,
      roleId: roleEnum.CONSUMER,
      permissionId: permissionEnum.TRANSACTION_VIEW,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 8,
    },
    update: {},
    create: {
      id: 8,
      roleId: roleEnum.CONSUMER,
      permissionId: permissionEnum.TRASH_VIEW,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 9,
    },
    update: {},
    create: {
      id: 9,
      roleId: roleEnum.CONSUMER,
      permissionId: permissionEnum.TRASH_RESTORE,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 10,
    },
    update: {},
    create: {
      id: 10,
      roleId: roleEnum.CONSUMER,
      permissionId: permissionEnum.TRASH_DELETE,
    }
  });
  await prismaServer.rolePermission.upsert({
    where: {
      id: 11,
    },
    update: {},
    create: {
      id: 11,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.INVITATION_VIEW,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 12,
    },
    update: {},
    create: {
      id: 12,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.INVITATION_CREATE,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 13,
    },
    update: {},
    create: {
      id: 13,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.INVITATION_DELETE,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 14,
    },
    update: {},
    create: {
      id: 14,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.INVITATION_EDIT,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 15,
    },
    update: {},
    create: {
      id: 15,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.CHECKOUT_VIEW,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 16,
    },
    update: {},
    create: {
      id: 16,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.CHECKOUT_PROCESS,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 17,
    },
    update: {},
    create: {
      id: 17,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.CHECKOUT_VOUCHER,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 18,
    },
    update: {},
    create: {
      id: 18,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.TRANSACTION_VIEW,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 19,
    },
    update: {},
    create: {
      id: 19,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.TRASH_VIEW,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 20,
    },
    update: {},
    create: {
      id: 20,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.TRASH_RESTORE,
    }
  });

  await prismaServer.rolePermission.upsert({
    where: {
      id: 21,
    },
    update: {},
    create: {
      id: 21,
      roleId: roleEnum.SELLER,
      permissionId: permissionEnum.TRASH_DELETE,
    }
  });


  // THEME
  await prismaServer.theme.upsert({
    where: {
      id: 1,
    },
    update: {},
    create: {
      id: 1,
      name: "Wayang",
      url: "wayang",
    }
  });

  await prismaServer.theme.upsert({
    where: {
      id: 2,
    },
    update: {},
    create: {
      id: 2,
      name: "Islamic Blue",
      url: "islamic-blue",
    }
  });

  await prismaServer.theme.upsert({
    where: {
      id: 3,
    },
    update: {},
    create: {
      id: 3,
      name: "Cherry Blossom",
      url: "cherry-blossom",
    }
  });
  
}

main();