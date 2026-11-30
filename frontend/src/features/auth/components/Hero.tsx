import { Box, Stack, Typography } from "@mui/material";
import glyph from "../../../shared/assets/icons/glyph.svg";
import hand from "../../../shared/assets/icons/hand-grabbing.svg";
import list from "../../../shared/assets/icons/list-magnifying-glass.svg";
import demo from "../../../shared/assets/videos/board.mp4";
import { accent, colors } from "../../../shared/theme/theme";
import { HeroTutorial } from "./HeroTutorial";

export const Hero = () => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        p: 5,
        display: "flex",
        flexDirection: "column",
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: accent["900"],
        bgcolor: colors.sidebar,
        borderRadius: 2,
        gap: 4,
      }}
    >
      <Box
        component="video"
        src={demo}
        autoPlay
        muted
        loop
        playsInline
        sx={{
          display: "block",
          flex: 1,
          minHeight: 0,
          width: "100%",
          objectFit: "cover",
          objectPosition: "top",
          boxShadow: "0 6px 18px 0 rgba(0,0,0,0.55)",
          borderRadius: 4,
          borderWidth: 1,
          borderStyle: "solid",
          borderColor: accent["900"],
        }}
      />

      <Stack spacing={3} sx={{ flexShrink: 0 }}>
        <Stack spacing={1}>
          <Typography
            sx={{ fontSize: 30, fontWeight: "medium", letterSpacing: "-0.6px" }}
          >
            Every list is a board.
          </Typography>
          <Typography color="secondary" sx={{ fontSize: 14 }}>
            Add tasks, then move them from TODO to DOING to DONE as the work
            happens.
          </Typography>
        </Stack>

        <Box sx={{ display: "flex", gap: 2.5 }}>
          <HeroTutorial
            title="Lists for everything"
            description="One list per project, searchable from the sidebar."
            icon={<img src={list} height={18} width={18} />}
          />
          <HeroTutorial
            title="Drag to update"
            description="Drop a task in another column to change its status."
            icon={<img src={hand} height={18} width={18} />}
          />
          <HeroTutorial
            title="Details on the side"
            description="Priority, due date, labels and notes for each task."
            icon={<img src={glyph} height={18} width={18} />}
          />
        </Box>
      </Stack>
    </Box>
  );
};
