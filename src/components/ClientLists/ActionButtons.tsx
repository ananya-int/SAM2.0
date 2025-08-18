import React from "react";
import DownloadIcon from "@mui/icons-material/Download";
import AddIcon from "@mui/icons-material/Add";
import {
  ActionButtonsContainer,
  DownloadButton,
  AddNewClientButton,
  addIconStyles,
} from "./ClientListComponentStyle";

interface ActionButtonsProps {
  onDownload?: () => void;
  onAddNewClient?: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  onDownload,
  onAddNewClient,
}) => {
  return (
    <ActionButtonsContainer>
      <DownloadButton
        variant="outlined"
        startIcon={
          <DownloadIcon
            sx={{
              fontSize: "16px",
              color: "inherit", // This will inherit the button's text color
              fontWeight: 500,
            }}
          />
        }
        onClick={onDownload}
        selected={true}
      >
        Download
      </DownloadButton>
      <AddNewClientButton
        variant="contained"
        onClick={onAddNewClient}
        selected={false}
      >
        Add New Company
      </AddNewClientButton>
    </ActionButtonsContainer>
  );
};

export default ActionButtons;
