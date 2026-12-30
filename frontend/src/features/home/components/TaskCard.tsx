import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import NorthIcon from "@mui/icons-material/North";
import SouthIcon from "@mui/icons-material/South";
import { Box, Card, Typography } from "@mui/material";
import { colord } from "colord";
import { useMemo, type ReactNode } from "react";
import equals from "../../../shared/assets/icons/equals.svg";
import { Tag } from "../../../shared/components/Tag";
import { accent, colors, neutral } from "../../../shared/theme/theme";

type TaskCardProps = {
  title: string;
  description: string | null;
  priority: "HIGH" | "MEDIUM" | "LOW";
  deadline: Date | null;
};

export const TaskCard = ({
  title,
  description,
  priority,
  deadline,
}: TaskCardProps) => {
  const lowColor = colord(colors.text).alpha(0.58).toRgbString();
  const priorityText = useMemo(() => {
    return priority.substring(0, 1) + priority.substring(1).toLowerCase();
  }, [priority]);

  const priorityStyle = useMemo<{
    bgcolor: string;
    icon: ReactNode;
    color?: string;
    borderColor?: string;
  }>(() => {
    switch (priority) {
      case "HIGH":
        return {
          bgcolor: accent["800"],
          icon: (
            <NorthIcon sx={{ color: accent["200"], height: 13, width: 13 }} />
          ),
        };
      case "MEDIUM":
        return {
          bgcolor: neutral["800"],
          icon: <img src={equals} style={{ height: 13, width: 13 }} />,
        };
      default:
        return {
          bgcolor: "transparent",
          icon: (
            <SouthIcon
              sx={{
                color: lowColor,
                height: 13,
                width: 13,
              }}
            />
          ),
          color: lowColor,
          borderColor: lowColor,
        };
    }
  }, [priority]);

  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 1,
        py: 1.25,
        px: 1.5,
        border: `1px solid ${neutral[800]}`,
        borderRadius: 2,
        flexShrink: 0,
      }}
    >
      <Typography sx={{ fontSize: 13.5, fontWeight: "medium" }}>
        {title}
      </Typography>
      {description && (
        <Typography color="secondary" sx={{ fontSize: 12.5 }}>
          {description}
        </Typography>
      )}
      <Box sx={{ display: "flex", gap: 0.75, alignItems: "center" }}>
        <Tag
          title={priorityText}
          bgcolor={priorityStyle.bgcolor}
          icon={priorityStyle.icon}
          color={priorityStyle.color}
          borderColor={priorityStyle.borderColor}
        />
        {deadline && (
          <Tag
            title={deadline.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
            bgcolor="transparent"
            color={neutral["400"]}
            icon={
              <CalendarTodayOutlinedIcon
                sx={{ color: neutral["400"], height: 13, width: 13 }}
              />
            }
          />
        )}
      </Box>
    </Card>
  );
};
