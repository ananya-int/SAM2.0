import styled from "styled-components";
interface SidemenuProps {
  expanded: boolean;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    [key: string]: string;
  };
}
export const HomeContainer = styled.div<SidemenuProps>(() => ({
  width: "100%",
  borderRadius: "0px 0px 25px 25px",
  backgroundColor: "white",
  display: "flex",
  flexDirection: "column",
  padding: "30px",
}));
