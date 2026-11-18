import { randomUUID } from "node:crypto";

const userPrefix = (userId: number) => `users/${userId}/`;

const taskListPrefix = (userId: number, taskListId: number) =>
  `${userPrefix(userId)}task-lists/${taskListId}/`;

export const storageKeys = {
  userPrefix,
  taskListPrefix,
  avatar: (userId: number, ext: string) =>
    `${userPrefix(userId)}avatar/${randomUUID()}.${ext}`,
  taskListImage: (userId: number, taskListId: number, ext: string) =>
    `${taskListPrefix(userId, taskListId)}image/${randomUUID()}.${ext}`,
  taskImage: (
    userId: number,
    taskListId: number,
    taskId: number,
    ext: string,
  ) =>
    `${taskListPrefix(userId, taskListId)}task/${taskId}/image/${randomUUID()}.${ext}`,
};
