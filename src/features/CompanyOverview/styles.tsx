import { styled } from "@mui/system";
import { Box, Button } from "@mui/material";
interface CompanyProps {
  expanded: boolean;
}

export const CompanyOverviewForm = styled(Box)(({ theme }) => ({
  // display: 'grid',
  gridTemplateColumns: "1fr 1fr", // Two sections side by side (Primary, Secondary)
  padding: theme.spacing(3),
  bottom: "10px",
  borderTop: `1px solid ${theme.palette.divider}`,
  ".section": {
    display: "grid",
    gridTemplateColumns: "1fr 2fr", // Label and Value layout
    rowGap: theme.spacing(2), // Space between rows
    marginBottom: theme.spacing(3), // Space between sections
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  ".header": {
    fontWeight: 600,
    fontSize: "1.1rem",
    textAlign: "left", // Center-align the headers
    paddingBottom: theme.spacing(2),
    color: theme.palette.background.default,
    marginBottom: "15px",
  },
  ".label": {
    fontWeight: 600,
    color: theme.palette.background.default,
    textAlign: "left",
    paddingBottom: theme.spacing(1),
    paddingRight: "10px",
  },
  ".value": {
    fontWeight: 400,
    color: theme.palette.background.default,
    textAlign: "left",
    paddingBottom: theme.spacing(2),
  },
}));

export const ButtonAction = styled(Button)<CompanyProps>(({ theme }) => ({
  height: "48px",
  width: "216px",
  borderRadius: "25px",
  backgroundColor: "#143346",
  color: "#FFFFFF",
  fontFamily: "Keep Calm Medium",
  fontSize: "16px",
  fontWeight: 500,
  alignItems: "right",
  marginBottom: "15px",
  left: "82%",
  "&:focus": {
    outlineOffset: "2px",
    outline: `1px solid ${theme.palette.primary.main}`,
  },
  "&:hover": {
    backgroundColor: "#11283D", // Slightly darker background color on hover
  },
}));

export const GenericFormContainer = styled(Box)(() => ({
  display: "flex",
  flexWrap: "wrap",
}));

export const GenericFormField = styled(Box)(() => ({
  display: "flex",
  "&.insuranceCoverageDiv": {
    width: "100%",
    alignItems: "center",
    ".label": {
      width: "42rem",
    },
  },
}));
