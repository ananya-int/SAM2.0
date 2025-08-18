import { Radio, TextareaAutosize, TextField, Theme } from "@mui/material";
import { styled } from "@mui/material/styles";

export const CustomRichTextField = styled(TextareaAutosize)(
  ({ theme }: { theme: Theme }) => ({
    flex: 1, // Input field takes the remaining width
    backgroundColor: "white",
    minHeight: "50px",
    resize: "none",
    borderColor: theme.palette.background.default, // Default border color
    width: "100%",
    borderRadius: "4px",
    padding: theme.spacing(1),
    fontSize: "16px",
    fontFamily: theme.typography.fontFamily,
    "&::placeholder": {
      color: theme.palette.background.default, // Change placeholder color
      fontSize: "16px",
      lineHeight: "24px",
      opacity: 1, // Ensure the placeholder is fully opaque
    },
    "&:hover": {
      borderColor: theme.palette.background.default, // Border color on hover
    },
    "&:focus": {
      borderColor: theme.palette.background.default, // Border color when focused
    },
  }),
);

export const CustomTextField = styled(TextField)(({ theme }) => ({
  flex: 1, // Input field takes the remaining width
  backgroundColor: "white",
  borderRadius: "4px",
  width: "100%",
  "& .MuiOutlinedInput-root": {
    width: "100%",
    borderRadius: "4px",
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.palette.background.default,
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.palette.background.default,
    },
  },
  "& .MuiOutlinedInput-input": {
    padding: theme.spacing(1),
    width: "100%",
    "&::placeholder": {
      color: theme.palette.action.disabled,
      opacity: 1,
    },
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: theme.palette.background.default,
  },
}));

export const CustomRadioButton = styled(Radio)(
  ({ theme }: { theme: Theme }) => ({
    color: theme.palette.background.default, // Default color
    "&.Mui-checked": {
      color: theme.palette.background.default, // Checked color
    },
    "&:hover": {
      backgroundColor: theme.palette.action.hover, // Hover background color
    },
    "& .MuiSvgIcon-root": {
      fontSize: "20px", // Customize radio icon size
    },
    "&.Mui-disabled": {
      color: theme.palette.action.disabled, // Disabled state color
    },
  }),
);
