// import { BorderAllRounded } from '@mui/icons-material';
import { Button } from "@mui/material";
import { styled } from "@mui/material/styles";
// import styledComponents from "styled-components";

// Button Styles
export const CustomButtonContainer = styled("div")({
  display: "flex",
  gap: "12px",
  height: "48px",
  width: "40%",
  // marginRight:'30px',
});

export const CustomButton = styled(Button)<{ selected?: boolean }>(
  ({ theme, selected }) => ({
    flex: 1,
    borderRadius: "25px",
    backgroundColor: selected ? "#0056b3" : "#143346", // Blue when selected, default color otherwise
    color: "#FFFFFF",
    fontFamily: "Keep Calm Medium",
    fontSize: "16px",
    fontWeight: 500,
    "&:focus": {
      outlineOffset: "2px",
      outline: `1px solid ${theme.palette.primary.main}`,
    },
    "&:hover": {
      backgroundColor: selected ? "#003f6d" : "#0F2838", // Darker shade when selected
    },
    "&:active": {
      backgroundColor: selected ? "#003f6d" : theme.palette.primary.dark, // Darker shade for active state when selected
    },
    "@media (max-width: 1200px)": {
      fontSize: "14px", // Adjust font size for smaller screens
    },
  }),
);
