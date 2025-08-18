import React from "react";
import { Box } from "@mui/material";
import { SideBar, IconClass, MenuItemBox, DividerLine } from "./styles";
import { useNavigate } from "react-router-dom";
import SCHLogo from "../../assets/SCH-logo-icon.svg";
import menuItems from "./menuItems"; // Separate file for menu data
import { useSidebar } from "../../contexts/SidebarContext";

const Sidemenu: React.FC = () => {
  const navigate = useNavigate();
  const { expanded } = useSidebar();

  return (
    <div>
      {/* Logo Section */}
      <IconClass
        expanded={expanded}
        role="navigation"
        id="SideIcon"
        aria-label="main navigation"
      >
        <Box
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <img src={SCHLogo} alt="SCH-logo" style={{ marginTop: "15px" }} />
          {expanded && <span>Santé Circle Health</span>}
        </Box>
      </IconClass>

      {/* Sidebar */}
      <SideBar expanded={expanded} role="navigation" id="SideBar">
        <DividerLine />
        {menuItems.map((item, index) => (
          <React.Fragment key={index}>
            <MenuItemBox
              expanded={expanded}
              onClick={() => item.path && navigate(item.path)}
            >
              <img src={item.icon} alt={item.label} className="icon" />
              <span className="label">{item.label}</span>
            </MenuItemBox>
            <DividerLine />
          </React.Fragment>
        ))}
      </SideBar>
    </div>
  );
};

export default Sidemenu;
