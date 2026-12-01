import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { accent, neutral } from "../theme/theme";

type TagProps = {
  title: string;
  bgcolor?: string;
  color?: string;
  icon?: ReactNode;
  borderColor?: string;
};

export const Tag = ({
  title,
  bgcolor = neutral["800"],
  color = accent["200"],
  icon,
  borderColor,
}: TagProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 0.5,
        alignItems: "center",
        bgcolor,
        px: 1,
        borderRadius: 0.75,
        border: borderColor ? `1px solid ${borderColor}` : undefined,
      }}
    >
      {icon}
      <Typography sx={{ fontSize: 13, color }}>{title}</Typography>
    </Box>
  );
};
