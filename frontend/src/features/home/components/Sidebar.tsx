import AddIcon from "@mui/icons-material/Add";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import {
  Box,
  Button,
  Card,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../core/hooks/useAuth";
import logo from "../../../shared/assets/icons/logo.svg";
import { Avatar } from "../../../shared/components/Avatar";
import { colors, theme } from "../../../shared/theme/theme";
import { useLogout } from "../../auth/hooks/useLogout";
import { useLists } from "../hooks/useLists";
import { useSelectedList } from "../hooks/useSelectedList";
import { ListLink } from "./ListLink";

type SidebarProps = {
  onAddListClick: () => void;
};

export const Sidebar = ({ onAddListClick }: SidebarProps) => {
  const { user } = useAuth();
  const { mutate } = useLogout();
  const navigate = useNavigate();
  const {
    lists,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useLists();
  const { selectedId } = useSelectedList();

  const handleLogout = () => {
    mutate();
    navigate("/login");
  };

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
          flex: 1,
          minHeight: 0,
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
            overflowY: "auto",
          }}
        >
          {lists.map((list, idx) => (
            <ListLink
              taskAmount={3}
              title={list.title}
              onClick={() => navigate(`/lists/${list.id}`)}
              active={list.id === selectedId}
              key={idx}
            />
          ))}
        </Box>
        {isFetchNextPageError && !isFetchingNextPage && (
          <Box
            role="alert"
            sx={{ display: "flex", gap: 1, alignItems: "center", px: 2, pt: 1 }}
          >
            <ErrorOutlineOutlinedIcon color="error" sx={{ fontSize: 16 }} />
            <Typography color="secondary" sx={{ fontSize: 12 }}>
              Couldn't load more lists.
            </Typography>
          </Box>
        )}
        {hasNextPage && (
          <Button
            color="secondary"
            sx={{ maxWidth: "fit-content", textTransform: "none" }}
            startIcon={<ArrowDropDownIcon />}
            disabled={isFetchingNextPage || !hasNextPage}
            onClick={() => fetchNextPage()}
          >
            Load more
          </Button>
        )}
      </Box>
      <Box
        sx={{
          display: "flex",
          borderTop: 1,
          borderTopStyle: "solid",
          borderTopColor: theme.palette.divider,
          p: 1,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Card
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            px: 0.75,
            py: 0.5,
            borderRadius: 2,
            cursor: "pointer",
          }}
        >
          <Avatar name={user!.name} avatarUrl={user?.avatarUrl} />
          <Stack>
            <Typography sx={{ fontSize: 13, fontWeight: "medium" }}>
              {user!.name}
            </Typography>
            <Typography color="secondary" sx={{ fontSize: 12 }}>
              {user!.email}
            </Typography>
          </Stack>
        </Card>
        <IconButton color="error" onClick={handleLogout}>
          <LogoutIcon />
        </IconButton>
      </Box>
    </Box>
  );
};
