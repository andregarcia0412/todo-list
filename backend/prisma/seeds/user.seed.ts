import { PrismaClient } from "../../generated/prisma/client";

export async function seedUsers(prisma: PrismaClient) {
  await prisma.userStatus.createMany({
    data: [{ status: "ACTIVE" }, { status: "INACTIVE" }],
    skipDuplicates: true,
  });
}
