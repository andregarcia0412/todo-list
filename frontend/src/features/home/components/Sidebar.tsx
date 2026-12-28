import AddIcon from "@mui/icons-material/Add";
import { Box, IconButton, Typography } from "@mui/material";
import { useState } from "react";
import logo from "../../../shared/assets/icons/logo.svg";
import { colors, theme } from "../../../shared/theme/theme";
import { useLists } from "../hooks/useLists";
import { ListLink } from "./ListLink";

type SidebarProps = {
  onAddListClick: () => void;
};

export const Sidebar = ({ onAddListClick }: SidebarProps) => {
  const { lists, hasNextPage, fetchNextPage, isFetchingNextPage } = useLists();
  const [activeListIdx, setActiveListIdx] = useState<number>(0);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        minWidth: "250px",
        bgcolor: colors.sidebar,
        borderRight: 1,
        borderRightStyle: "solid",
        borderRightColor: theme.palette.divider,
      }}
    >
      <Box
        sx={{
          display: "flex",
          gap: 1.25,
          alignItems: "center",
          px: 2,
          pt: 2,
        }}
      >
        <img src={logo} />
        <Typography sx={{ fontSize: 15, fontWeight: "medium" }}>
          Lanes
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            display: "flex",
            px: 2,
            py: 1.5,
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <Typography color="secondary" sx={{ fontSize: 12 }}>
            LISTS
          </Typography>
          <IconButton
            color="secondary"
            onClick={onAddListClick}
            sx={{ width: "12px", height: "12px" }}
          >
            <AddIcon />
          </IconButton>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 0.25,
            px: 1,
            py: 0.5,
          }}
        >
          {lists.map((list, idx) => (
            <ListLink
              taskAmount={3}
              title={list.title}
              onClick={() => setActiveListIdx(idx)}
              active={activeListIdx === idx}
              key={idx}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};
