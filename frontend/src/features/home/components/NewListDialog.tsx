import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Typography,
} from "@mui/material";
import { useState, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { Input } from "../../../shared/components/Input";
import { colors, neutral } from "../../../shared/theme/theme";
import { useCreateList } from "../hooks/useCreateList";
import { createListSchema, type CreateListInput } from "../schema/list.schema";

type NewListModalDialog = {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
};
type CreateListField = keyof CreateListInput;
type FormErrors = Partial<Record<CreateListField, string>>;

export const NewListDialog = ({
  open,
  onClose,
  onSave,
}: NewListModalDialog) => {
  const { mutate, errorMessage, isPending, reset } = useCreateList();
  const navigate = useNavigate();
  const [form, setForm] = useState<CreateListInput>({
    title: "",
    description: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const updateField = (field: CreateListField) => (value: string) => {
    if (errorMessage) reset();
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const parsed = createListSchema.safeParse(form);

    if (!parsed.success) {
      const { fieldErrors } = z.flattenError(parsed.error);
      setErrors({
        title: fieldErrors.title?.[0],
        description: fieldErrors.description?.[0],
      });
      return;
    }

    setErrors({});
    mutate(parsed.data, {
      onSuccess: (list) => {
        setForm({
          title: "",
          description: "",
        });
        onSave();
        navigate(`/lists/${list.id}`);
      },
    });
  };

  const handleClose = () => {
    setForm({
      title: "",
      description: "",
    });
    reset();
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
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

        <Box
          id="new-list-form"
          component="form"
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          onSubmit={handleSubmit}
        >
          <Input
            label="Name"
            placeholder="e.g. Product launch"
            onChange={updateField("title")}
            value={form.title}
            maxLength={100}
            error={errors.title}
          />

          <Input
            label="Description (optional)"
            placeholder="What is this list for?"
            onChange={updateField("description")}
            value={form.description ?? ""}
            maxLength={512}
            error={errors.description}
          />

          {errorMessage && (
            <Typography color="error" sx={{ fontSize: 14 }}>
              {errorMessage}
            </Typography>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 2.5, pb: 2.5 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          sx={{ textTransform: "none", borderRadius: 1 }}
        >
          Cancel
        </Button>
        <Button
          variant="outlined"
          sx={{ textTransform: "none", borderRadius: 1 }}
          type="submit"
          form="new-list-form"
          loading={isPending}
        >
          Create list
        </Button>
      </DialogActions>
    </Dialog>
  );
};
