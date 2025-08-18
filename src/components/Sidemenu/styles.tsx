import styled from "styled-components";

interface SidemenuProps {
  expanded: boolean;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    [key: string]: string;
  };
}

export const SideBar = styled.div<SidemenuProps>(({ expanded }) => ({
  marginTop: "20px",
  display: "flex",
  flexDirection: "column",
  alignItems: expanded ? "flex-start" : "center",
  gap: "0px", // Removed gap to let divider align properly
  padding: "10px",
  width: expanded ? "239px" : "121px",
  height: "671px",
  borderRadius: "8px",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  transition: "width 0.3s ease, align-items 0.3s",
  overflow: "visible",
  color: "#FFFFFF",
}));

export const MenuItemBox = styled.div<SidemenuProps>(({ expanded }) => ({
  display: "flex",
  alignItems: "center",
  // marginLeft: expanded ? "10px" : "",
  padding: "10px 0",
  width: "100%",
  cursor: "pointer",
  position: "relative", // Ensure relative positioning for pseudo-element
  "&:hover": {
    color: "#AED137", // Change the background color on hover
  },
  "&:hover .icon": {
    // backgroundColor:'#AED137',
    color: "#AED137", // Change the icon color on hover
  },
  "&:before": {
    content: '""',
    position: "absolute",
    top: 0,
    // left: expanded ? '-20px' : '',
    width: "8px", // Adjust width for the corner effect
    height: "100%",
    borderRadius: "25px",
    backgroundColor: "transparent",
    transition: "background-color 0.3s ease", // Smooth transition effect
  },
  "&:hover:before": {
    backgroundColor: "#AED137", // Change corner color on hover
  },
  "& .label": {
    marginLeft: "15px",
    fontSize: "16px",
    display: expanded ? "inline" : "none",
  },
  "& .icon": {
    marginLeft: expanded ? "15px" : "30px",
    transition: "color 0.3s ease", // Smooth color change for the icon
  },
}));

export const IconClass = styled.div<SidemenuProps>(({ expanded }) => ({
  fontFamily: "Keep Calm Medium",
  width: expanded ? "224px" : "104px",
  height: "99px",
  borderRadius: "0px 24px 24px 0px",
  backgroundColor: "#FFFFFF",
  margin: "5px 0px 0px 0px",
  transition: "width 0.3s ease, opacity 0.3s ease",
}));

export const DividerLine = styled.div(() => ({
  width: "100%",
  height: "1px",
  backgroundColor: "#ddd",
  margin: "8px 0", // Add spacing around the divider
}));
