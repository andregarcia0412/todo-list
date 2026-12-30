import { Box, CircularProgress, Typography } from "@mui/material";
import { useListTasks } from "../hooks/useListTasks";
import { TaskCard } from "./TaskCard";
import { TaskColumn } from "./TaskColumn";

const columns = [
  { type: "todo", status: "TODO" },
  { type: "doing", status: "DOING" },
  { type: "done", status: "DONE" },
] as const;

type TaskBoardProps = {
  listId: number;
};

export const TaskBoard = ({ listId }: TaskBoardProps) => {
  const { tasks, isPending, errorMessage } = useListTasks(listId);

  if (isPending) return <CircularProgress sx={{ m: "auto" }} />;
  if (errorMessage && tasks.length === 0)
    return (
      <Typography role="alert" color="secondary" sx={{ m: "auto" }}>
        {errorMessage}
      </Typography>
    );

  return (
    <Box sx={{ display: "flex", gap: 2, flex: 1, minHeight: 0 }}>
      {columns.map(({ type, status }) => {
        const columnTasks = tasks.filter((task) => task.status === status);
        return (
          <TaskColumn
            key={type}
            type={type}
            amount={columnTasks.length}
            onAddTask={() => {}}
          >
            {columnTasks.map((task) => (
              <TaskCard
                key={task.id}
                title={task.title}
                description={task.description}
                priority={task.priority}
                deadline={task.deadline}
              />
            ))}
          </TaskColumn>
        );
      })}
    </Box>
  );
};
