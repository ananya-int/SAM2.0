import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

export const CustomRadioWrapper = styled(Box)(() => ({
  display: "flex",
  // width: '45px',
  flexDirection: "column", // Stack elements one by one
  alignItems: "flex-start", // Align items to the start
  borderRadius: "8px",
  "&:hover": {
    borderColor: "#143346", // Highlight border on hover
  },
  // gap:'2px'
}));
