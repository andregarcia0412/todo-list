import { Avatar as MuiAvatar } from "@mui/material";
import { useMemo } from "react";
import { accent } from "../theme/theme";

type AvatarProps = {
  name: string;
  avatarUrl?: string | null;
};

export const Avatar = ({ name, avatarUrl }: AvatarProps) => {
  const abbr = useMemo(() => {
    const splitted = name.split(" ");
    if (splitted[1]) return (splitted[0][0] + splitted[1][0]).toUpperCase();
    return (splitted[0][0] + splitted[0][1]).toUpperCase();
  }, [name]);
  return (
    <MuiAvatar
      src={avatarUrl ?? undefined}
      alt={name}
      sx={{
        width: 32,
        height: 32,
        fontSize: 14,
        bgcolor: accent["800"],
        color: "white",
      }}
    >
      {abbr}
    </MuiAvatar>
  );
};
