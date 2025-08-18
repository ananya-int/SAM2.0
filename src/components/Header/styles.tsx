import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
interface SidemenuProps {
  expanded: boolean;
  // theme: any;
}
export const StyledContainer = styled(Box)<SidemenuProps>(() => ({
  justifyContent: "space-between",
  alignItems: "center",
  height: "106px",
  borderRadius: "25px 25px 0px 0px",
  backgroundColor: "#fff",
  width: "99%",
  padding: "30px",
  margin: "0px 10px",
  position: "relative",
}));
export const Container = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
}));
export const SearchContainer = styled(Box)(() => ({
  width: "50%",
  height: "32px",
  borderRadius: "25px 25px 25px 25px",
  border: "0.6px solid transparent",
  display: "flex",
  alignItems: "center",
  backgroundColor: "#F1F2F2",
  boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
  paddingLeft: "15px",
}));

export const ProfileContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  marginRight: "20px",
  cursor: "pointer",
  right: "20px",
}));

export const BorderLine = styled(Box)(() => ({
  width: "100%", // Adjust width to account for side menu
  // maxWidth: '1488px',
  height: "2px",
  marginTop: "10px",
  marginBottom: "10px",
  backgroundColor: "#D0D5DD",
  transition: "width 0.3s ease", // Smooth transition for width change
}));
