import { prismaServer } from "@/helpers/db";

export async function configSeed() {
  await prismaServer.config.upsert({
    where: {
      id: 1,
    },
    update: {},
    create: {
      id: 1,
      isDevelopment: false,
      isMaintenance: false,
    }
  });
}