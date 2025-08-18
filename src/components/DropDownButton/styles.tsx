import { styled } from "@mui/material/styles";
export const CustomDropdown = styled("select")<{
  hasError: boolean;
}>(({ theme, hasError }) => ({
  flex: 1, // Dropdown takes the remaining width
  border: hasError ? "1px solid red" : "0.5px solid #143346",
  borderRadius: "4px",
  padding: theme.spacing(1),
  fontFamily: "Keep Calm Book",
  fontSize: "16px",
  width: "100%",
  backgroundColor: "white",
}));
