import AddIcon from "@mui/icons-material/Add";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import TonalityOutlinedIcon from "@mui/icons-material/TonalityOutlined";
import { Box, IconButton, Typography } from "@mui/material";
import { useMemo, type ReactNode } from "react";
import { colors } from "../../../shared/theme/theme";

type TaskColumnProps = {
  children: ReactNode;
  type: "todo" | "doing" | "done";
  amount: number;
  onAddTask: () => void;
};

export const TaskColumn = ({
  children,
  type,
  amount,
  onAddTask,
}: TaskColumnProps) => {
  const typeStyles = useMemo(() => {
    switch (type) {
      case "todo":
        return {
          label: "TODO",
          icon: <CircleOutlinedIcon color="primary" />,
        };
      case "doing":
        return {
          label: "DOING",
          icon: <TonalityOutlinedIcon color="primary" />,
        };
      case "done":
        return {
          label: "DONE",
          icon: <CheckCircleOutlineOutlinedIcon color="primary" />,
        };
    }
  }, [type]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: colors.surface,
        borderRadius: 4,
        p: 1,
        gap: 1,
        flex: 1,
        minHeight: 0,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 1.75,
          py: 2.25,
        }}
      >
        <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
          {typeStyles.icon}
          <Typography>{typeStyles.label}</Typography>
          <Typography
            sx={{
              color: colors.text + "a6",
              fontSize: 12,
              bgcolor: colors.text + "14",
              width: 18,
              height: 18,
              textAlign: "center",
              borderRadius: 9,
            }}
          >
            {amount}
          </Typography>
        </Box>
        <IconButton color="primary" onClick={onAddTask} aria-label="Add task">
          <AddIcon />
        </IconButton>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
          overflowY: "auto",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};
