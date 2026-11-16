import { PrismaClient } from "../../generated/prisma/client";

export async function seedTasks(prisma: PrismaClient) {
  await prisma.taskStatus.createMany({
    data: [{ status: "TODO" }, { status: "DOING" }, { status: "DONE" }],
    skipDuplicates: true,
  });

  await prisma.taskPriority.createMany({
    data: [{ priority: "LOW" }, { priority: "MEDIUM" }, { priority: "HIGH" }],
    skipDuplicates: true,
  });
}
