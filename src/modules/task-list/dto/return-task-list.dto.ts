import { TaskList } from "../../../../generated/prisma/browser";

export class ReturnTaskListDto {
  id: number;
  title: string;
  description: string | null;
  createdAt: Date;

  constructor(
    id: number,
    title: string,
    description: string | null,
    createdAt: Date,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.createdAt = createdAt;
  }

  static fromEntity(taskList: TaskList): ReturnTaskListDto {
    return new ReturnTaskListDto(
      taskList.id,
      taskList.title,
      taskList.description,
      taskList.createdAt,
    );
  }
}
