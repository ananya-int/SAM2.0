import { styled } from "@mui/material/styles";
import { Box, TextField, Button } from "@mui/material";

// SearchBar Container
export const SearchBarContainer = styled(Box)(() => ({
  flexGrow: 1,
  maxWidth: "450px",
  minWidth: "380px",
  display: "flex",
  alignItems: "center",
  gap: "12px",
}));

// Custom SearchBar TextField
export const SearchTextField = styled(TextField)(() => ({
  width: "100%",
  "& .MuiOutlinedInput-root": {
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    height: "45px",
    fontSize: "14px",
    fontFamily: "Keep Calm Book",
    "& fieldset": {
      borderColor: "#d0d5dd",
      borderWidth: "1px",
    },
    "&:hover fieldset": {
      borderColor: "#98a2b3",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#667085",
      borderWidth: "1px",
    },
    "& input": {
      padding: "8px 0 8px 12px",
      fontSize: "14px",
      fontFamily: "Keep Calm Book",
      color: "#101828",
      "&::placeholder": {
        color: "#667085",
        opacity: 1,
        fontSize: "14px",
        fontFamily: "Keep Calm Book",
      },
    },
  },
  "& .MuiInputAdornment-root": {
    marginLeft: "8px",
  },
}));

export const RefreshButton = styled(Button)<{ selected?: boolean }>(
  ({ theme, selected }) => ({
    flex: 1,
    borderRadius: "8px",
    backgroundColor: selected ? "#0056b3" : "#092753", // Blue when selected, default color otherwise
    color: "#FFFFFF",
    fontFamily: "Keep Calm Medium",
    fontSize: "16px",
    fontWeight: 500,
    height: "45px",
    padding: "8px 16px",
    minWidth: "auto",
    "&:focus": {
      outlineOffset: "2px",
      outline: `1px solid ${theme.palette.primary.main}`,
    },
    "&:hover": {
      backgroundColor: selected ? "#003f6d" : "#0F2838", // Darker shade when selected
    },
    "&:active": {
      backgroundColor: selected ? "#003f6d" : theme.palette.primary.dark, // Darker shade for active state when selected
    },
    "@media (max-width: 1200px)": {
      fontSize: "14px", // Adjust font size for smaller screens
    },
  })
);

// Action Buttons Container
export const ActionButtonsContainer = styled(Box)(() => ({
  display: "flex",
  gap: "12px",
  alignItems: "center",
}));

// Download Button
export const DownloadButton = styled(Button)<{ selected?: boolean }>(
  ({ theme, selected }) => ({
    borderColor: "#092753",
    color: "#092753",
    textTransform: "none",
    fontFamily: "Keep Calm Medium",
    fontSize: "14px",
    fontWeight: 500,
    borderRadius: "8px",
    height: "45px",
    padding: "8px 16px",
    minWidth: "auto",
    "&:hover": {
      borderColor: "#98a2b3",
      backgroundColor: selected ? "#003f6d" : "#0F2838",
      color: "#ffffff", // White text and icon on hover
      fontWeight: 500,
      "& .MuiSvgIcon-root": {
        color: "#ffffff", // Ensure icon is white on hover
      },
    },
    "&:focus": {
      outlineOffset: "2px",
      outline: `1px solid ${theme.palette.primary.main}`,
    },
    "&:active": {
      backgroundColor: selected ? "#003f6d" : theme.palette.primary.dark,
      color: "#ffffff",
      "& .MuiSvgIcon-root": {
        color: "#ffffff",
      },
    },
    "@media (max-width: 1200px)": {
      fontSize: "14px",
    },
  })
);

// Add New Client Button
export const AddNewClientButton = styled(Button)<{ selected?: boolean }>(
  ({ theme, selected }) => ({
    backgroundColor: "#092753",
    color: "white",
    textTransform: "none",
    fontFamily: "Keep Calm Medium",
    fontSize: "14px",
    fontWeight: 500,
    borderRadius: "8px",
    height: "45px",
    padding: "8px 16px",
    minWidth: "auto",
    "&:focus": {
      outlineOffset: "2px",
      outline: `1px solid ${theme.palette.primary.main}`,
    },
    "&:hover": {
      backgroundColor: selected ? "#003f6d" : "#0F2838", // Darker shade when selected
    },
    "&:active": {
      backgroundColor: selected ? "#003f6d" : theme.palette.primary.dark, // Darker shade for active state when selected
    },
    "@media (max-width: 1200px)": {
      fontSize: "14px", // Adjust font size for smaller screens
    },
  })
);

// Search Icon Styles
export const searchIconStyles = {
  color: "#667085",
  fontSize: "20px",
};

// Note: Download icon styles are now handled directly in the component with color: "inherit"

// Add Icon Styles
export const addIconStyles = {
  fontSize: "16px",
  color: "white",
};
