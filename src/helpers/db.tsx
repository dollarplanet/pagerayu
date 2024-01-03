import { Prisma, PrismaClient } from '@prisma/client';
import {DefaultArgs} from '@prisma/client/runtime/library';

const prismaClientSingleton = () => {
  return new PrismaClient();
};

declare global {
  let prisma: undefined | ReturnType<typeof prismaClientSingleton>;
}

export const prisma = ((globalThis as any).prisma as ReturnType<typeof prismaClientSingleton>) ?? prismaClientSingleton();

if (process.env.NODE_ENV !== 'production') ((globalThis as any).prisma as ReturnType<typeof prismaClientSingleton>) = prisma;

export const connectionString = process.env.DATABASE_URL ?? "";