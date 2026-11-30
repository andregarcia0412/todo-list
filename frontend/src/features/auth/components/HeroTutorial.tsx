import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

type HeroTutorialProps = {
  title: string;
  description: string;
  icon: ReactNode;
};

export const HeroTutorial = ({
  title,
  description,
  icon,
}: HeroTutorialProps) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
      {icon}
      <Typography sx={{ fontSize: 13, fontWeight: "medium" }}>
        {title}
      </Typography>
      <Typography color="secondary" sx={{ fontSize: 12 }}>
        {description}
      </Typography>
    </Box>
  );
};
