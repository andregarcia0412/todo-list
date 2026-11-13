import { TaskWithStatus } from "../interface/task.repository.port";

export class ReturnTaskDto {
  id: number;
  title: string;
  description: string | null;
  deadline: Date | null;
  status: string;
  createdAt: Date;

  constructor(
    id: number,
    title: string,
    description: string | null,
    deadline: Date | null,
    status: string,
    createdAt: Date,
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.deadline = deadline;
    this.status = status;
    this.createdAt = createdAt;
  }

  static fromEntity(task: TaskWithStatus): ReturnTaskDto {
    return new ReturnTaskDto(
      task.id,
      task.title,
      task.description,
      task.deadline,
      task.taskStatus.status,
      task.createdAt,
    );
  }
}
