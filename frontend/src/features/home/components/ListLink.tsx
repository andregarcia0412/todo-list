import { Box, Typography } from "@mui/material";

type ListLinkProps = {
  title: string;
  taskAmount: number;
  active?: boolean;
  onClick: () => void;
};

export const ListLink = ({
  title,
  taskAmount,
  active,
  onClick,
}: ListLinkProps) => {
  return (
    <Box
      onClick={onClick}
      sx={[
        {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          p: 1,
          borderRadius: 2,
          cursor: "pointer",
          "&:hover": {
            bgcolor: "divider",
          },
        },
        active ? { bgcolor: "divider" } : {},
      ]}
    >
      <Typography color={!active ? "secondary" : ""} sx={{ fontSize: 14 }}>
        {title}
      </Typography>
      <Typography color="secondary" sx={{ fontSize: 12 }}>
        {taskAmount}
      </Typography>
    </Box>
  );
};
