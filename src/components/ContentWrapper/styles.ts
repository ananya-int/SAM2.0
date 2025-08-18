import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";

export const StyledContentWrapper = styled(Box)(() => ({
  height: "100%",
  // display: 'grid',
  // gridTemplateRows: 'auto 1fr auto',
  // gridTemplateColumns: '100%',
  fontSize: "16px",
  // lineHeight: '24px',
  width: "99%",
  margin: "0px 10px",
  borderRadius: "0px 0px 25px 25px",
  backgroundColor: "white",
  display: "flex",
  flexDirection: "column",
  padding: "30px",
})) as typeof Box;

export const FooterActionSection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
  flexDirection: "row",
  justifyContent: "space-between",
  height: "97px",
  backgroundSize: "100% 90%",
  backgroundPosition: "bottom",
  borderTop: "1px solid #143346",
  padding: theme.spacing(3, 2),
})) as typeof Box;
