import { alpha, createTheme } from "@mui/material/styles";

export const neutral = {
  100: "#f3f5fe",
  200: "#e4e7f5",
  300: "#cfd3e5",
  400: "#b2b6ca",
  500: "#9397ab",
  600: "#75798c",
  700: "#595d6c",
  800: "#3f424d",
  900: "#292b31",
};

export const accent = {
  100: "#f5f4ff",
  200: "#e7e5fe",
  300: "#d2cefd",
  400: "#b5abfc",
  500: "#968ae0",
  600: "#796cbf",
  700: "#5d5294",
  800: "#423a6a",
  900: "#2b2741",
};

export const colors = {
  bg: "#161826",
  surface: "#232532",
  sidebar: "#1b1d2b",
  text: "#e9e9ed",
  primary: "#9184d9",
  danger: "#ec8b7c",
  overlay: "rgba(8, 9, 16, 0.6)",
};

type Ramp = typeof neutral;

declare module "@mui/material/styles" {
  interface Palette {
    neutral: Ramp;
    accent: Ramp;
    surface: { sidebar: string; overlay: string };
  }
  interface PaletteOptions {
    neutral?: Ramp;
    accent?: Ramp;
    surface?: { sidebar: string; overlay: string };
  }
}

export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: colors.primary, contrastText: colors.text },
    secondary: { main: neutral[500], contrastText: colors.text },
    error: { main: colors.danger, contrastText: colors.text },
    text: {
      primary: colors.text,
      secondary: alpha(colors.text, 0.58),
      disabled: alpha(colors.text, 0.4),
    },
    divider: alpha(colors.text, 0.16),
    background: { default: colors.bg, paper: colors.surface },
    neutral,
    accent,
    surface: { sidebar: colors.sidebar, overlay: colors.overlay },
  },
  typography: { fontFamily: '"Inter", system-ui, sans-serif' },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "*::-webkit-scrollbar": { width: 6, height: 6 },
        "*::-webkit-scrollbar-track, *::-webkit-scrollbar-corner": {
          backgroundColor: "transparent",
        },
        "*::-webkit-scrollbar-thumb": {
          backgroundColor: neutral[700],
          borderRadius: 999,
        },
        "*::-webkit-scrollbar-thumb:hover": {
          backgroundColor: neutral[600],
        },
        "@supports not selector(::-webkit-scrollbar)": {
          "*": {
            scrollbarWidth: "thin",
            scrollbarColor: `${neutral[700]} transparent`,
          },
        },
      },
    },
  },
});
