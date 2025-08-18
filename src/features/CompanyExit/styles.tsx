import { styled } from "@mui/material";

export const EndPage = styled("div")(() => ({
  height: "763px",
  display: "flex", // Flexbox to enable layout control
  flexDirection: "column", // Arrange content vertically (column direction)
  justifyContent: "center", // Center horizontally
  alignItems: "center", // Center vertically
  position: "relative", // Allows absolute positioning for other elements if needed
}));

export const EndPageContext = styled("div")(() => ({
  fontFamily: "sans-serif",
  fontWeight: 600,
  fontSize: "1.1rem",
  color: "black",
  textAlign: "center",
  marginTop: "50px",
  ".subText": {
    fontSize: "20px",
    lineHeight: "28px",
    fontWeight: 100,
  },
}));
