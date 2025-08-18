import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Checkbox,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

export interface ClientData {
  id: string;
  businessName: string;
  numberOfEmployees: number;
  phoneNumber: string;
  emailAddress: string;
  clientType: string;
  status: "Active" | "Inactive";
}

interface ClientTableProps {
  clients: ClientData[];
  selectedClients: string[];
  onSelectClient: (clientId: string) => void;
  onSelectAll: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClientAction?: (clientId: string) => void;
}

const ClientTable: React.FC<ClientTableProps> = ({
  clients,
  selectedClients,
  onSelectClient,
  onSelectAll,
  onClientAction,
}) => {
  const isAllSelected =
    clients.length > 0 && selectedClients.length === clients.length;
  const isIndeterminate =
    selectedClients.length > 0 && selectedClients.length < clients.length;

  return (
    <TableContainer
      component={Paper}
      sx={{
        boxShadow: "none",
        border: "1px solid #e0e0e0",
        borderRadius: "8px",
        mt: 2,
      }}
    >
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
            <TableCell padding="checkbox">
              <Checkbox
                indeterminate={isIndeterminate}
                checked={isAllSelected}
                onChange={onSelectAll}
                sx={{
                  color: "primary.main",
                  "&.Mui-checked": {
                    color: "primary.main",
                  },
                }}
              />
            </TableCell>
            <TableCell sx={{ fontFamily: "Keep Calm Medium", fontWeight: 600 }}>
              Business Name
            </TableCell>
            <TableCell sx={{ fontFamily: "Keep Calm Medium", fontWeight: 600 }}>
              Number of Employees
            </TableCell>
            <TableCell sx={{ fontFamily: "Keep Calm Medium", fontWeight: 600 }}>
              Phone Number
            </TableCell>
            <TableCell sx={{ fontFamily: "Keep Calm Medium", fontWeight: 600 }}>
              Email Address
            </TableCell>
            <TableCell sx={{ fontFamily: "Keep Calm Medium", fontWeight: 600 }}>
              Client Type
            </TableCell>
            <TableCell sx={{ fontFamily: "Keep Calm Medium", fontWeight: 600 }}>
              Status
            </TableCell>
            <TableCell sx={{ fontFamily: "Keep Calm Medium", fontWeight: 600 }}>
              Action
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {clients.map((client) => (
            <TableRow
              key={client.id}
              hover
              sx={{
                "&:hover": { backgroundColor: "#f9f9f9" },
                borderBottom: "1px solid #e0e0e0",
              }}
            >
              <TableCell padding="checkbox">
                <Checkbox
                  checked={selectedClients.includes(client.id)}
                  onChange={() => onSelectClient(client.id)}
                  sx={{
                    color: "primary.main",
                    "&.Mui-checked": {
                      color: "primary.main",
                    },
                  }}
                />
              </TableCell>
              <TableCell sx={{ fontFamily: "Keep Calm Book" }}>
                {client.businessName}
              </TableCell>
              <TableCell sx={{ fontFamily: "Keep Calm Book" }}>
                {client.numberOfEmployees}
              </TableCell>
              <TableCell sx={{ fontFamily: "Keep Calm Book" }}>
                {client.phoneNumber}
              </TableCell>
              <TableCell sx={{ fontFamily: "Keep Calm Book" }}>
                {client.emailAddress}
              </TableCell>
              <TableCell sx={{ fontFamily: "Keep Calm Book" }}>
                {client.clientType}
              </TableCell>
              <TableCell>
                <Chip
                  label={client.status}
                  size="small"
                  sx={{
                    backgroundColor:
                      client.status === "Active" ? "#e8f5e8" : "#ffeaea",
                    color: client.status === "Active" ? "#2e7d32" : "#d32f2f",
                    fontFamily: "Keep Calm Book",
                    fontSize: "12px",
                    fontWeight: 500,
                  }}
                />
              </TableCell>
              <TableCell>
                <IconButton
                  size="small"
                  onClick={() => onClientAction?.(client.id)}
                  sx={{ color: "action.active" }}
                >
                  <MoreVertIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ClientTable;
