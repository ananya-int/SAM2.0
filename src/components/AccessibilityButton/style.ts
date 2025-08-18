import { Button } from "@mui/material";
import { styled } from "@mui/material/styles";

export const ButtonAccessibility = styled(Button)(({ theme }) => ({
  margin: 0,
  top: "auto",
  right: 70,
  bottom: 110,
  left: "auto",
  position: "fixed",
  width: 60,
  height: 60,
  border: `solid 6px ${theme.palette.background.default}`,
  borderRadius: "100%",
  zIndex: 1000,
  backgroundColor: "white",
  padding: 4,
  color: theme.palette.background.default,
  "&:hover": {
    backgroundColor: theme.palette.success.main,
  },
}));

export const IconInner = styled("span")(({ theme }) => ({
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "100%",
  backgroundColor: theme.palette.background.default,
}));
