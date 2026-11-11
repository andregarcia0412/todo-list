import { prisma } from "../../src/shared/database/prisma";
import { seedTasks } from "./task.seed";
import { seedUsers } from "./user.seed";

async function main() {
  await seedUsers(prisma);
  await seedTasks(prisma);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
