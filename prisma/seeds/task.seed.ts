import { PrismaClient } from "../../generated/prisma/client";

export async function seedTasks(prisma: PrismaClient) {
  await prisma.taskStatus.createMany({
    data: [{ status: "TODO" }, { status: "DOING" }, { status: "DONE" }],
    skipDuplicates: true,
  });
}
