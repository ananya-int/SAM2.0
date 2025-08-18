import React from "react";
import { InputBase } from "@mui/material";
import {
  BorderLine,
  ProfileContainer,
  SearchContainer,
  StyledContainer,
  Container,
} from "./styles";
import SearchIcon from "@mui/icons-material/Search";
import Avatar from "../../assets/Avatar.svg";
import { useSidebar } from "../../contexts/SidebarContext";
import ResizeBar from "../ResizeBar";
const Header = () => {
  const { expanded } = useSidebar();
  return (
    <StyledContainer expanded={expanded}>
      <Container>
        <SearchContainer>
          <SearchIcon sx={{ color: "#aaa" }} />
          <InputBase
            placeholder="Search"
            sx={{
              marginLeft: 1,
              flex: 1,
              fontSize: "14px",
              fontFamily: "Keep Calm Medium",
            }}
          />
        </SearchContainer>
        <ProfileContainer>
          <span
            style={{
              marginRight: "10px",
              fontSize: "14px",
              fontFamily: "Keep Calm Medium",
            }}
          >
            Yvonne Chan
          </span>
          <img
            src={Avatar}
            alt="Profile"
            style={{ borderRadius: "50%", width: "63px", height: "63px" }}
          />
        </ProfileContainer>
      </Container>
      <BorderLine />
      <ResizeBar />
    </StyledContainer>
  );
};
export default Header;
