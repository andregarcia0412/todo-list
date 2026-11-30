import { Stack, Typography } from "@mui/material";

export const AuthPage = () => {
  return (
    <Stack>
      <Typography sx={{ fontSize: 26 }}>Create your account</Typography>
      <Typography color="secondary" sx={{ fontSize: 14 }}>
        Organize your work in lists, each with its own board
      </Typography>
    </Stack>
  );
};
