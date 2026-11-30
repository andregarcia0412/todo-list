import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Box,
  IconButton,
  InputAdornment,
  InputLabel,
  TextField,
} from "@mui/material";
import { useId, useMemo, useState } from "react";

type InputProps = {
  label: string;
  placeholder: string;
  type?: "email" | "password" | "text";
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  error?: string;
};
export const Input = ({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  maxLength,
  error,
}: InputProps) => {
  const id = useId();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const inputType = useMemo(() => {
    if (type !== "password") return type;
    return showPassword ? "text" : "password";
  }, [showPassword, type]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
      {label && (
        <InputLabel
          htmlFor={id}
          color="secondary"
          error={!!error}
          sx={{ fontSize: 12, fontWeight: "medium" }}
        >
          {label}
        </InputLabel>
      )}
      <TextField
        id={id}
        type={inputType}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        size="small"
        error={!!error}
        helperText={error}
        slotProps={{
          htmlInput: { maxLength },
          formHelperText: { sx: { mx: 0 } },
          input: {
            endAdornment: type === "password" && (
              <InputAdornment position="end">
                <IconButton
                  edge="end"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <VisibilityOff color="secondary" />
                  ) : (
                    <Visibility color="secondary" />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            bgcolor: "background.paper",
            borderRadius: 2,
            "&:not(.Mui-error):not(.Mui-focused)": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "secondary",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "secondary.light",
              },
            },
          },
        }}
      />
    </Box>
  );
};
