// import { BorderAllRounded } from '@mui/icons-material';
import { Box, Radio, FormControlLabel, Theme, Button } from "@mui/material";
import { styled } from "@mui/material/styles";
import styledComponents from "styled-components";
interface CompanyProps {
  expanded: boolean;
}

// Main Company Container
export const CompanyContainer = styledComponents.div<CompanyProps>(() => ({
  // borderRadius: "0px 0px 25px 25px",
  // backgroundColor: "white",
  // display: "flex",
  // flexDirection: "column",
  // padding: "30px",
  width: "100%",
}));

// Page Title
export const Title = styled("h1")({
  fontFamily: "Keep Calm Medium",
  fontSize: "28px",
  fontWeight: 500,
  lineHeight: "34px",
  textAlign: "left",
  marginTop: "-20px",
  marginLeft: "20px",
});

// Separator Line
export const BorderLine = styled(Box)({
  width: "100%", // Adjust width to account for side menu
  height: "1.5px",
  marginTop: "20px",
  marginBottom: "20px",
  backgroundColor: "#D0D5DD",
  transition: "width 0.3s ease", // Smooth transition for width chang
  bottom: "50px",
});

// Context Section
export const CompanyContext = styled("div")(() => ({
  width: "calc(100% - 46px)",
  position: "relative",
  left: "8px",
  borderRadius: "24px",
  backgroundColor: "#F1F2F2",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  "& .companyInfo": {
    padding: "10px",
    backgroundColor: "#DFE1E4",
    fontFamily: "Keep Calm Medium",
    fontSize: "20px",
    fontWeight: "bold",
    marginTop: "20px",
    marginBottom: "20px",
    cursor: "pointer",
    display: "flex", // Align icon and text in a row
    alignItems: "center", // Center vertically
    gap: "10px", // Space between the icon and text
  },
  "& .addIcon": {
    width: "24px", // Adjust size
    height: "24px", // Adjust size
    objectFit: "contain", // Ensure proper aspect ratio
  },
  "& .minusIcon": {
    width: "24px", // Adjust size
    height: "24px", // Adjust size
    objectFit: "contain", // Ensure proper aspect ratio
  },
}));

export const CompanyForm = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: "flex",
  flexDirection: "column", // Stack rows vertically
  // gap: theme.spacing(-1), // Space between rows
  backgroundColor: "#F1F2F2", // Match CompanyContext background
  borderRadius: "12px",
  padding: "10px", // Add padding inside the form
  marginTop: "-20px", // Adjust form position to match header
  "& .form-row": {
    display: "flex", // Align label and input field side-by-side
    alignItems: "center",
    justifyContent: "space-between",
  },
  "& .label": {
    fontFamily: "Keep Calm Book",
    fontSize: "14px",
    fontWeight: 400,
    lineHeight: "24px",
    minWidth: "230px", // Fixed width for labels for proper alignment
    textAlign: "left",
  },
  "& .MuiDivider-root": {
    backgroundColor: "#D0D5DD", // Custom divider color
    height: "1px",
    margin: theme.spacing(1, 0), // Add spacing around the divider
    width: "100%",
  },
  MuiFormLabel: {
    asterisk: {
      color: "#db3131",
      "&$error": {
        color: "#db3131",
      },
    },
  },
}));

export const DashboardLine = styled(Box)({
  width: "24px",
  height: "8px",
  backgroundColor: "#6EAA09",
  borderRadius: "24px",
  marginBottom: "10px",
});

export const CustomDropdown = styled("select")<{
  hasError: boolean;
}>(({ theme, hasError }) => ({
  flex: 1, // Dropdown takes the remaining width
  border: hasError ? "1px solid red" : "0.5px solid #bdb9b9",
  borderRadius: "4px",
  padding: theme.spacing(1),
  fontFamily: "Keep Calm Book",
}));
// Button Styles
export const CustomButtonContainer = styled("div")({
  display: "flex",
  gap: "16px",
  height: "48px",
  width: "40%",
});

export const StyledRadio = styled(Radio)(() => ({
  color: "#143346", // Default color for the radio
  "&.Mui-checked": {
    color: "#143346", // Custom color when selected
  },
  "&:hover": {
    backgroundColor: "rgba(29, 78, 216, 0.1)", // Light hover effect
  },
}));

export const CustomRadioWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column", // Stack elements one by one
  alignItems: "flex-start", // Align items to the start
  // padding: "10px 20px",
  margin: "0px 0px 2px -45px",
  borderRadius: "8px",
  "&:hover": {
    borderColor: "#143346", // Highlight border on hover
  },
}));

export const CustomLabel = styled(FormControlLabel)(() => ({
  flex: 1,
  "& .MuiTypography-root": {
    fontFamily: "Keep Calm Book",
    fontSize: "14px",
    fontWeight: "500",
  },
}));

export const AccessibilityWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row", // Align elements side by side
  alignItems: "center", // Center items vertically
  padding: "10px 20px",
  borderRadius: "8px",
  marginBottom: "10px",
  color: "#143346", // Icon color
  fontSize: "12px",
  "&:hover": {
    borderColor: "#143346", // Highlight border on hover
  },
}));

export const FooterContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column", // Stack pagination and buttons vertically
  alignItems: "center",
  justifyContent: "flex-start", // Align to the top for pagination
  position: "relative",
  marginTop: "50px",
  bottom: "20px",
  left: "6px",
  marginRight: "60px",
}));

export const FooterPagination = styled("div")({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  gap: "10px",
  fontFamily: "sans-serif",
  fontSize: "14px",
  color: "grey",
  marginBottom: "10px", // Add space below pagination
});

export const FooterButton = styled(Button)(({ theme }: { theme: Theme }) => ({
  height: "48px",
  width: "207px",
  borderRadius: "25px",
  backgroundColor: "#143346",
  color: "#FFFFFF",
  fontFamily: "Keep Calm Medium",
  fontSize: "16px",
  fontWeight: 500,
  alignItems: "center",
  "&:focus": {
    outlineOffset: "2px",
    outline: `1px solid ${theme.palette.primary.main}`,
  },
})) as typeof Button;
