import { Box, CircularProgress, Fade } from "@mui/material";

type FullScreenLoaderProps = {
  label?: string;
};

export const FullScreenLoader = ({
  label = "Loading",
}: FullScreenLoaderProps) => (
  <Box
    role="status"
    aria-live="polite"
    sx={{
      display: "grid",
      placeItems: "center",
      minHeight: "100dvh",
      bgcolor: "background.default",
    }}
  >
    <Fade in timeout={400} style={{ transitionDelay: "300ms" }}>
      <CircularProgress size={32} thickness={4} aria-label={label} />
    </Fade>
  </Box>
);
