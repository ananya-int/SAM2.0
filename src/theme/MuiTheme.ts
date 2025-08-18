// theme.js
import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    red: {
      error: string;
    };
    green: {
      success: string;
    };
  }
  interface PaletteOptions {
    red?: {
      error: string;
    };
    green?: {
      success: string;
    };
  }
}

const theme = createTheme({
  palette: {
    common: {
      black: "#000000",
      white: "#FFFFFF",
    },
    primary: {
      main: "#6200ea",
    },
    secondary: {
      main: "#03dac5",
    },
    success: {
      main: "#2fff00ff",
    },
    background: {
      default: "#143346",
    },
    text: {
      primary: "#000000",
    },
    error: {
      main: "#B00020",
    },
    warning: {
      main: "#D91212",
    },
    info: {
      main: "#2196F3",
    },
    divider: "#E0E0E0",
    red: {
      error: "#F4D3D3",
    },
    green: {
      success: "#A5CB32",
    },
    action: {
      active: "#000000",
      hover: "#E0E0E0",
      selected: "#E0E0E0",
      disabled: "#BDBDBD",
      disabledBackground: "#F5F5F5",
    },
    tonalOffset: 0.2,
  },
  typography: {
    fontFamily: "Keep Calm Book",
  },
});

export default theme;
