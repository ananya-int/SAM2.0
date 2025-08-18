import { Box, Theme, Button } from "@mui/material";
import { styled } from "@mui/material/styles";
export const FooterContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column", // Stack pagination and buttons vertically
  alignItems: "center",
  justifyContent: "flex-start", // Align to the top for pagination
  position: "relative",
  marginTop: "50px",
  bottom: "20px",
  left: "6px",
  marginRight: "60px",
}));

export const FooterPagination = styled("div")({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  gap: "10px",
  fontFamily: "sans-serif",
  fontSize: "14px",
  color: "grey",
  marginBottom: "10px", // Add space below pagination
});

export const FooterButton = styled(Button)(({ theme }: { theme: Theme }) => ({
  height: "48px",
  width: "207px",
  borderRadius: "25px",
  backgroundColor: "#143346",
  color: "#FFFFFF",
  fontFamily: "Keep Calm Medium",
  fontSize: "16px",
  fontWeight: 500,
  alignItems: "center",
  "&:focus": {
    outlineOffset: "2px",
    outline: `1px solid ${theme.palette.primary.main}`,
  },
})) as typeof Button;
