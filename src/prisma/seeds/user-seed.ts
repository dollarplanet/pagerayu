import { prismaServer } from "@/helpers/db";

export async function userSeed() {
    await prismaServer.user.upsert({
        where: {
            id: 1,
        },
        update: {},
        create: {
            id: 1,
            email: "pagerayu.business@gmail.com",
            role: "ADMIN",
        }
    });
}