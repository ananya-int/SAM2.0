import React from "react";
import { Box } from "@mui/material";
import ContentWrapper from "../../components/ContentWrapper";
import { useSidebar } from "../../contexts/SidebarContext";
import {
  CompanyContainer,
  CompanyContext,
  FooterButton,
  FooterContainer,
} from "../CompanySetup/styles";
import end from "../../assets/end.png";
import { EndPage, EndPageContext } from "./styles";

const CompanyExit = () => {
  const { expanded } = useSidebar();
  return (
    <ContentWrapper>
      <CompanyContainer expanded={expanded}>
        <CompanyContext>
          <EndPage>
            <img src={end} alt={"exit Icon"} className="exitIcon" />
            <EndPageContext>
              Thank you!
              <Box className="subText">
                Your Parent Company Information has been saved.
              </Box>
            </EndPageContext>
          </EndPage>
        </CompanyContext>
        <FooterContainer>
          <Box style={{ display: "flex", gap: "16px" }}>
            <FooterButton type="submit">Done</FooterButton>
          </Box>
        </FooterContainer>
      </CompanyContainer>
    </ContentWrapper>
  );
};

export default CompanyExit;
