import React from "react";
import { Table, TableBody, TableHead } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import {
  StyledTableContainer,
  StyledTableHeaderRow,
  StyledTableBodyRow,
  StyledHeaderTableCell,
  StyledBodyTableCell,
  StyledActionTableCell,
  StyledTableCheckbox,
  StyledStatusChip,
  StyledActionIconButton,
} from "./ClientListComponentStyle";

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
    <StyledTableContainer>
      <Table>
        <TableHead>
          <StyledTableHeaderRow>
            <StyledHeaderTableCell padding="checkbox">
              <StyledTableCheckbox
                indeterminate={isIndeterminate}
                checked={isAllSelected}
                onChange={onSelectAll}
              />
            </StyledHeaderTableCell>
            <StyledHeaderTableCell>Business Name</StyledHeaderTableCell>
            <StyledHeaderTableCell>Number of Employees</StyledHeaderTableCell>
            <StyledHeaderTableCell>Phone Number</StyledHeaderTableCell>
            <StyledHeaderTableCell>Email Address</StyledHeaderTableCell>
            <StyledHeaderTableCell>Company Type</StyledHeaderTableCell>
            <StyledHeaderTableCell>Status</StyledHeaderTableCell>
            <StyledActionTableCell>Action</StyledActionTableCell>
          </StyledTableHeaderRow>
        </TableHead>
        <TableBody>
          {clients.map((client) => (
            <StyledTableBodyRow key={client.id} hover>
              <StyledHeaderTableCell padding="checkbox">
                <StyledTableCheckbox
                  checked={selectedClients.includes(client.id)}
                  onChange={() => onSelectClient(client.id)}
                />
              </StyledHeaderTableCell>
              <StyledBodyTableCell>{client.businessName}</StyledBodyTableCell>
              <StyledBodyTableCell>
                {client.numberOfEmployees}
              </StyledBodyTableCell>
              <StyledBodyTableCell>{client.phoneNumber}</StyledBodyTableCell>
              <StyledBodyTableCell>{client.emailAddress}</StyledBodyTableCell>
              <StyledBodyTableCell>{client.clientType}</StyledBodyTableCell>
              <StyledHeaderTableCell>
                <StyledStatusChip
                  label={client.status}
                  size="small"
                  status={client.status}
                />
              </StyledHeaderTableCell>
              <StyledActionTableCell>
                <StyledActionIconButton
                  size="small"
                  onClick={() => onClientAction?.(client.id)}
                >
                  <MoreHorizIcon />
                </StyledActionIconButton>
              </StyledActionTableCell>
            </StyledTableBodyRow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
};

export default ClientTable;
