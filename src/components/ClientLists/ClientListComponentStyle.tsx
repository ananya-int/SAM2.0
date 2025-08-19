import { styled } from "@mui/material/styles";
import {
  Box,
  TextField,
  Button,
  TableContainer,
  TableRow,
  TableCell,
  Checkbox,
  Chip,
  IconButton,
} from "@mui/material";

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

// ============ ClientTable Styles ============

// Table Container
export const StyledTableContainer = styled(TableContainer)(() => ({
  boxShadow: "none",
  border: "1px solid #e0e0e0",
  borderRadius: "8px",
  marginTop: "16px",
}));

// Table Header Row
export const StyledTableHeaderRow = styled(TableRow)(() => ({
  backgroundColor: "#f5f5f5",
}));

// Table Body Row
export const StyledTableBodyRow = styled(TableRow)(() => ({
  "&:hover": {
    backgroundColor: "#f9f9f9",
  },
  borderBottom: "1px solid #e0e0e0",
}));

// Header Table Cell
export const StyledHeaderTableCell = styled(TableCell)(() => ({
  fontFamily: "Keep Calm Medium",
  fontWeight: 500,
}));

// Body Table Cell
export const StyledBodyTableCell = styled(TableCell)(() => ({
  fontFamily: "Keep Calm Book",
}));

// Action Table Cell (for last column - centered)
export const StyledActionTableCell = styled(TableCell)(() => ({
  fontFamily: "Keep Calm Medium",
  fontWeight: 500,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

// Table Checkbox
export const StyledTableCheckbox = styled(Checkbox)(() => ({
  color: "#AED137",
  "&.Mui-checked": {
    color: "#AED137",
  },
}));

// Status Chip
export const StyledStatusChip = styled(Chip)<{ status: "Active" | "Inactive" }>(
  ({ status }) => ({
    backgroundColor: status === "Active" ? "#416100" : "#416100",
    color: status === "Active" ? "#ffffff" : "#ffffff",
    fontFamily: "Keep Calm Book",
    fontSize: "12px",
    fontWeight: 500,
    padding: "16px 4px",
    borderRadius: "4px",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: status === "Active" ? "#0F2838" : "#0F2838",
      color: status === "Active" ? "#ffffff" : "#ffffff",
    },
    "&:active": {
      backgroundColor: status === "Active" ? "#0F2838" : "#0F2838",
      color: status === "Active" ? "#ffffff" : "#ffffff",
    },
    "&:focus": {
      outlineOffset: "2px",
      outline: "1px solid #416100",
    },
  })
);

// Action IconButton
export const StyledActionIconButton = styled(IconButton)(() => ({
  color: "#0F2838",
  backgroundColor: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  alignSelf: "center",
  width: "30px",
  height: "30px",
  borderRadius: "8px",
  border: "1px solid #989898",
  "&:hover": {
    color: "#0F2838",
    backgroundColor: "#ffffff",
  },
  "&:active": {
    color: "#0F2838",
    backgroundColor: "#ffffff",
  },
  "&:focus": {
    outlineOffset: "2px",
    outline: "1px solid #0F2838",
    backgroundColor: "#ffffff",
  },
}));
