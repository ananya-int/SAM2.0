import React from "react";
import { Box } from "@mui/material";
import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import { useNavigate } from "react-router-dom";
import { FooterButton, FooterContainer, FooterPagination } from "./style";

interface FooterProps {
  onApplyChanges: () => void;
  onSave: () => void;
  onCancel: () => void;
  pageNumber: number;
  totalPages: number;
  navigateBackTo?: string; // Optional, if not provided the back arrow won't be shown
  navigateForwardTo?: string; // Optional, if not provided the forward arrow won't be shown
  navigateToFirst?: string; // Optional, if not provided the first arrow won't be shown
  navigateToLast?: string; // Optional, if not provided the last arrow won't be shown
}

const Footer: React.FC<FooterProps> = ({
  onApplyChanges,
  onSave,
  onCancel,
  pageNumber,
  totalPages,
  navigateBackTo,
  navigateForwardTo,
  navigateToLast,
  navigateToFirst,
}) => {
  const navigate = useNavigate();

  return (
    <FooterContainer>
      <FooterPagination>
        {navigateBackTo ? (
          <>
            <KeyboardDoubleArrowLeftIcon
              onClick={() => navigateToFirst && navigate(navigateToFirst)}
              style={{ color: "#143346", cursor: "pointer" }}
            />
            <ArrowBackIosIcon
              style={{ color: "#143346", fontSize: "small", cursor: "pointer" }}
              onClick={() => navigate(navigateBackTo)} // Navigate to the back path
            />
          </>
        ) : (
          <>
            <KeyboardDoubleArrowLeftIcon style={{ color: "gray" }} />
            <ArrowBackIosIcon style={{ color: "gray", fontSize: "small" }} />
          </>
        )}

        <span style={{ color: "#143346" }}>
          {" "}
          Page {pageNumber} of {totalPages}{" "}
        </span>

        {navigateForwardTo ? (
          <>
            <ArrowForwardIosIcon
              style={{ color: "#143346", fontSize: "small", cursor: "pointer" }}
              onClick={() => navigate(navigateForwardTo)} // Navigate to the forward path
            />
            <KeyboardDoubleArrowRightIcon
              onClick={() => navigateToLast && navigate(navigateToLast)}
              style={{ color: "#143346", cursor: "pointer" }}
            />
          </>
        ) : (
          <>
            <ArrowForwardIosIcon style={{ color: "gray", fontSize: "small" }} />
            <KeyboardDoubleArrowRightIcon style={{ color: "gray" }} />
          </>
        )}
      </FooterPagination>

      <Box
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <FooterButton type="submit" onClick={onApplyChanges}>
          Apply Changes
        </FooterButton>
        <Box style={{ display: "flex", gap: "16px" }}>
          <FooterButton type="submit" onClick={onSave}>
            Save
          </FooterButton>
          <FooterButton type="button" onClick={onCancel}>
            Cancel
          </FooterButton>
        </Box>
      </Box>
    </FooterContainer>
  );
};

export default Footer;
