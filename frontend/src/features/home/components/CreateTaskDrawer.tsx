import { Box, Drawer, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

type CreateTaskDrawerProps = {
  listName: string;
  open: boolean;
  onClose: () => void;
};

export const CreateTaskDrawer = ({
  listName,
  open,
  onClose,
}: CreateTaskDrawerProps) => {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box component={"header"}>
        <Typography color="secondary" sx={{ fontSize: 13 }}>
          {listName}
        </Typography>
        <IconButton color="secondary">
          <CloseIcon />
        </IconButton>
      </Box>
    </Drawer>
  );
};
