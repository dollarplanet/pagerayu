import { PrismaClient } from '@prisma/client';

const prismaClientSingleton = () => {
  return new PrismaClient();
};

declare global {
  let prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

export const prismaServer = ((globalThis as any).prisma as ReturnType<typeof prismaClientSingleton>) ?? prismaClientSingleton();

if (process.env.NODE_ENV !== 'production') ((globalThis as any).prisma as ReturnType<typeof prismaClientSingleton>) = prismaServer;