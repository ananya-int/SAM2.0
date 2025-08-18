import styled from "styled-components";
interface SidemenuProps {
  expanded: boolean;
}
export const DashboardContainer = styled.div<SidemenuProps>(({ expanded }) => ({
  width: expanded ? "calc(100% - 249px)" : "calc(100% - 136px)",
  left: expanded ? "249px" : "136px",
  height: "auto",
  position: "absolute",
  // right: '3px',
  top: "110px",
  borderRadius: "0px 0px 25px 25px",
  backgroundColor: "white",
  // transition: 'width 0.3s ease',
  display: "flex",
  flexDirection: "column",
  padding: "20px",
}));
