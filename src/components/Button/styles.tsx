import { styled } from "@mui/material/styles";
import Button, { ButtonProps } from "@mui/material/Button";

export const CustomButton = styled(Button)<ButtonProps>(({ theme }) => ({
  width: "100%",
  borderRadius: 20,
  textTransform: "none",
  padding: "10px 16px",
  fontWeight: 600,
  fontSize: "16px",
  // Default variant styling
  "&.MuiButton-contained": {
    boxShadow: "none",
    "&:hover": {
      boxShadow: "none",
    },
  },

  // Size variants
  "&.MuiButton-sizeLarge": {
    padding: "12px 24px",
  },
  "&.MuiButton-sizeSmall": {
    padding: "4px 8px",
  },

  // Color variants - using theme colors
  "&.MuiButton-containedPrimary": {
    backgroundColor: theme.palette.background.default,
    color: theme.palette.common.white,
  },

  "&.MuiButton-containedSecondary": {
    backgroundColor: theme.palette.common.white,
    color: theme.palette.background.default,
  },

  // Outlined variants
  "&.MuiButton-outlined": {
    borderWidth: "1px",
    "&:hover": {
      borderWidth: "1px",
    },
  },

  // Disabled state
  "&.Mui-disabled": {
    opacity: 0.6,
  },
}));
