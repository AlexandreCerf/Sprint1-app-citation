import { PrismaClient } from "../lib/generated/prisma";

const PrismaClientSingleTon = () => {
    return new PrismaClient();
}

declare const globalThis: {
    prismaGlobal: ReturnType<typeof PrismaClientSingleTon>;
} & typeof global;

export const prisma = globalThis.prismaGlobal ?? PrismaClientSingleTon();

if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma