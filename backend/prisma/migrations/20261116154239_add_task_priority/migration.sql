-- AlterTable
ALTER TABLE "Task"
ADD COLUMN "task_priority_id" INTEGER NOT NULL DEFAULT 2;

-- CreateTable
CREATE TABLE "TaskPriority" (
    "id" SERIAL NOT NULL,
    "priority" VARCHAR(45) NOT NULL,
    CONSTRAINT "TaskPriority_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TaskPriority_priority_key" ON "TaskPriority" ("priority");

-- CreateIndex
CREATE INDEX "Task_task_priority_id_idx" ON "Task" ("task_priority_id");

-- AddForeignKey
ALTER TABLE "Task"
ADD CONSTRAINT "Task_task_priority_id_fkey" FOREIGN KEY ("task_priority_id") REFERENCES "TaskPriority" ("id") ON DELETE RESTRICT ON UPDATE CASCADE;