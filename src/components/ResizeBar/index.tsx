// import ContentWrapper from '../../components/ContentWrapper';
import React from "react";
import { Box } from "@mui/material";
import Rescale from "../../assets/Rescale.svg";
import { useSidebar } from "../../contexts/SidebarContext";
import { ResizeContainer } from "./styles";
/**
 * ResizeBar Component
 * @returns JSX.Element
 */
const ResizeBar = () => {
  const { toggleSidebar } = useSidebar();
  return (
    <ResizeContainer>
      <Box onClick={toggleSidebar}>
        <img src={Rescale} alt="resize" className="img" />
      </Box>
    </ResizeContainer>
  );
};

export default ResizeBar;
