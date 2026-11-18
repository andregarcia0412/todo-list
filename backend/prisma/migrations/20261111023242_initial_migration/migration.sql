-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "storage_key" VARCHAR(255),
    "user_status_id" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMPTZ (3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserStatus" (
    "id" SERIAL NOT NULL,
    "status" VARCHAR(45) NOT NULL,
    CONSTRAINT "UserStatus_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TaskList" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(100) NOT NULL,
    "description" TEXT,
    "storage_key" VARCHAR(255),
    "user_id" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ (3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "TaskList_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Task" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "storage_key" VARCHAR(255),
    "deadline" TIMESTAMPTZ (3),
    "task_list_id" INTEGER NOT NULL,
    "created_at" TIMESTAMPTZ (3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "task_status_id" INTEGER NOT NULL DEFAULT 1,
    CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TaskStatus" (
    "id" SERIAL NOT NULL,
    "status" VARCHAR(45) NOT NULL,
    CONSTRAINT "TaskStatus_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User" ("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_storage_key_key" ON "User" ("storage_key");

-- CreateIndex
CREATE INDEX "User_user_status_id_idx" ON "User" ("user_status_id");

-- CreateIndex
CREATE UNIQUE INDEX "UserStatus_status_key" ON "UserStatus" ("status");

-- CreateIndex
CREATE UNIQUE INDEX "TaskList_storage_key_key" ON "TaskList" ("storage_key");

-- CreateIndex
CREATE INDEX "TaskList_user_id_idx" ON "TaskList" ("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "Task_storage_key_key" ON "Task" ("storage_key");

-- CreateIndex
CREATE INDEX "Task_task_list_id_idx" ON "Task" ("task_list_id");

-- CreateIndex
CREATE INDEX "Task_task_status_id_idx" ON "Task" ("task_status_id");

-- CreateIndex
CREATE UNIQUE INDEX "TaskStatus_status_key" ON "TaskStatus" ("status");

-- AddForeignKey
ALTER TABLE "User"
ADD CONSTRAINT "User_user_status_id_fkey" FOREIGN KEY ("user_status_id") REFERENCES "UserStatus" ("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TaskList"
ADD CONSTRAINT "TaskList_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Task"
ADD CONSTRAINT "Task_task_list_id_fkey" FOREIGN KEY ("task_list_id") REFERENCES "TaskList" ("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Task"
ADD CONSTRAINT "Task_task_status_id_fkey" FOREIGN KEY ("task_status_id") REFERENCES "TaskStatus" ("id") ON DELETE RESTRICT ON UPDATE CASCADE;