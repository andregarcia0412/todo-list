import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { colors } from "../../shared/theme/theme";
import { NewListDialog } from "./components/NewListDialog";
import { Sidebar } from "./components/Sidebar";
import { TaskCard } from "./components/TaskCard";
import { TaskColumn } from "./components/TaskColumn";
import { useSelectedList } from "./hooks/useSelectedList";

export const Home = () => {
  const { data: list, errorMessage, isEmpty } = useSelectedList();
  const [createListDialogOpen, setCreateListDialogOpen] =
    useState<boolean>(false);

  const onCreateListClose = () => {
    setCreateListDialogOpen(false);
  };

  const onCreateListSave = () => {
    setCreateListDialogOpen(false);
  };
  return (
    <Box sx={{ display: "flex", gap: 2 }}>
      <Sidebar onAddListClick={() => setCreateListDialogOpen(true)} />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          width: "100%",
          pb: 3,
          px: 1,
        }}
      >
        {list ? (
          <>
            <Box sx={{ display: "flex", p: 3 }}>
              <Stack spacing={0.25}>
                <Typography
                  sx={{
                    color: colors.text,
                    fontSize: 22,
                    fontWeight: "medium",
                  }}
                >
                  {list?.title}
                </Typography>
                {list?.description && (
                  <Typography color="secondary" sx={{ fontSize: 13 }}>
                    {list?.description}
                  </Typography>
                )}
              </Stack>
            </Box>
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flex: 1,
                minHeight: 0,
              }}
            >
              <TaskColumn amount={3} type="todo" onAddTask={() => {}}>
                <TaskCard
                  title="Finalize pricing page copy"
                  priority="LOW"
                  description="Align the tiers with the new annual discount and update the FAQ"
                  deadline={new Date("12-2-26")}
                />
              </TaskColumn>
              <TaskColumn amount={3} type="doing" onAddTask={() => {}}>
                <TaskCard
                  title="Finalize pricing page copy"
                  priority="LOW"
                  description="Align the tiers with the new annual discount and update the FAQ"
                  deadline={new Date("12-2-26")}
                />
              </TaskColumn>
              <TaskColumn amount={3} type="done" onAddTask={() => {}}>
                <TaskCard
                  title="Finalize pricing page copy"
                  priority="LOW"
                  description="Align the tiers with the new annual discount and update the FAQ"
                  deadline={new Date("12-2-26")}
                />
              </TaskColumn>
            </Box>
          </>
        ) : (
          <Box sx={{ display: "grid", placeItems: "center", flex: 1 }}>
            {errorMessage ? (
              <Typography role="alert" color="secondary">
                {errorMessage}
              </Typography>
            ) : isEmpty ? (
              <Stack spacing={1}>
                <Typography color="secondary">
                  Create your first list to get started.
                </Typography>
                <Button
                  variant="outlined"
                  sx={{ textTransform: "none", borderRadius: 2 }}
                  onClick={() => setCreateListDialogOpen(true)}
                >
                  Create list
                </Button>
              </Stack>
            ) : (
              <CircularProgress />
            )}
          </Box>
        )}
      </Box>
      <NewListDialog
        open={createListDialogOpen}
        onClose={onCreateListClose}
        onSave={onCreateListSave}
      />
    </Box>
  );
};
