import AddIcon from "@mui/icons-material/Add";
import {
  Box,
  Button,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { colors } from "../../shared/theme/theme";
import { CreateTaskDrawer } from "./components/CreateTaskDrawer";
import { NewListDialog } from "./components/NewListDialog";
import { Sidebar } from "./components/Sidebar";
import { TaskBoard } from "./components/TaskBoard";
import { useSelectedList } from "./hooks/useSelectedList";

export const Home = () => {
  const { data: list, errorMessage, isEmpty } = useSelectedList();
  const [createListDialogOpen, setCreateListDialogOpen] =
    useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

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
            <Box
              sx={{
                display: "flex",
                p: 3,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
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
              <Button
                variant="outlined"
                sx={{ textTransform: "none", borderRadius: 2 }}
                startIcon={<AddIcon />}
                onClick={() => setDrawerOpen(true)}
              >
                New task
              </Button>
            </Box>
            <TaskBoard listId={list.id} />
            <CreateTaskDrawer
              listName={list.title}
              onClose={() => setDrawerOpen(false)}
              open={drawerOpen}
            />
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
        onClose={() => setCreateListDialogOpen(false)}
        onSave={() => setCreateListDialogOpen(false)}
      />
    </Box>
  );
};
