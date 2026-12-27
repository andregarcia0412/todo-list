import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Typography,
} from "@mui/material";
import { colors, neutral } from "../../../shared/theme/theme";

type NewListModalDialog = {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
};

export const NewListDialog = ({
  open,
  onClose,
  onSave,
}: NewListModalDialog) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            border: 1,
            borderColor: neutral["500"],
            borderRadius: 4,
            bgcolor: colors.surface,
            backgroundImage: "none",
          },
        },
      }}
    >
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          p: 2.5,
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
          <Typography sx={{ fontSize: 18, fontWeight: "medium" }}>
            New list
          </Typography>
          <Typography color="secondary" sx={{ fontSize: 14 }}>
            Each list gets its own TODO, DOING and DONE board.
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 2.5, pb: 2.5 }}>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{ textTransform: "none", borderRadius: 1 }}
        >
          Cancel
        </Button>
        <Button
          onClick={onSave}
          variant="outlined"
          sx={{ textTransform: "none", borderRadius: 1 }}
        >
          Create list
        </Button>
      </DialogActions>
    </Dialog>
  );
};
