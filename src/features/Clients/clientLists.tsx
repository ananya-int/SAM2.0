import React, { useState } from "react";
import ContentWrapper from "../../components/ContentWrapper";
import {
  ClientContainer,
  Title,
  HeaderSection,
  SearchSection,
  TableSection,
  BorderLine,
} from "./clientListStyle";
import SearchBar from "../../components/ClientLists/SearchBar";
import ActionButtons from "../../components/ClientLists/ActionButtons";
import ClientTable, {
  ClientData,
} from "../../components/ClientLists/ClientTable";

// Sample data - replace with your actual data source
const sampleClients: ClientData[] = [
  {
    id: "1",
    businessName: "Same Care Health",
    numberOfEmployees: 2500,
    phoneNumber: "+1(647)-963-6181",
    emailAddress: "testmail@gmail.com",
    clientType: "Reseller & Employer",
    status: "Active",
  },
  {
    id: "2",
    businessName: "Posure Clinic",
    numberOfEmployees: 15,
    phoneNumber: "+1(647)-963-6181",
    emailAddress: "testmail@gmail.com",
    clientType: "Reseller",
    status: "Active",
  },
  {
    id: "3",
    businessName: "Atmos Trucking Co.",
    numberOfEmployees: 50,
    phoneNumber: "+1(647)-963-6181",
    emailAddress: "testmail@gmail.com",
    clientType: "Employer",
    status: "Active",
  },
  {
    id: "4",
    businessName: "Atmos Trucking Co.",
    numberOfEmployees: 50,
    phoneNumber: "+1(647)-963-6181",
    emailAddress: "testmail@gmail.com",
    clientType: "Employer",
    status: "Active",
  },
  {
    id: "5",
    businessName: "Atmos Trucking Co.",
    numberOfEmployees: 50,
    phoneNumber: "+1(647)-963-6181",
    emailAddress: "testmail@gmail.com",
    clientType: "Employer",
    status: "Active",
  },
  {
    id: "6",
    businessName: "Atmos Trucking Co.",
    numberOfEmployees: 50,
    phoneNumber: "+1(647)-963-6181",
    emailAddress: "testmail@gmail.com",
    clientType: "Employer",
    status: "Active",
  },
  {
    id: "7",
    businessName: "Atmos Trucking Co.",
    numberOfEmployees: 50,
    phoneNumber: "+1(647)-963-6181",
    emailAddress: "testmail@gmail.com",
    clientType: "Employer",
    status: "Active",
  },
  {
    id: "8",
    businessName: "Atmos Trucking Co.",
    numberOfEmployees: 50,
    phoneNumber: "+1(647)-963-6181",
    emailAddress: "testmail@gmail.com",
    clientType: "Employer",
    status: "Active",
  },
  {
    id: "9",
    businessName: "Atmos Trucking Co.",
    numberOfEmployees: 50,
    phoneNumber: "+1(647)-963-6181",
    emailAddress: "testmail@gmail.com",
    clientType: "Employer",
    status: "Active",
  },
  {
    id: "10",
    businessName: "Atmos Trucking Co.",
    numberOfEmployees: 50,
    phoneNumber: "+1(647)-963-6181",
    emailAddress: "testmail@gmail.com",
    clientType: "Employer",
    status: "Active",
  },
];

const ClientLists = () => {
  const [searchValue, setSearchValue] = useState("");
  const [selectedClients, setSelectedClients] = useState<string[]>([]);
  const [clients] = useState<ClientData[]>(sampleClients);

  // Filter clients based on search value
  const filteredClients = clients.filter(
    (client) =>
      client.businessName.toLowerCase().includes(searchValue.toLowerCase()) ||
      client.emailAddress.toLowerCase().includes(searchValue.toLowerCase()) ||
      client.clientType.toLowerCase().includes(searchValue.toLowerCase())
  );

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
  };

  const handleSelectClient = (clientId: string) => {
    setSelectedClients((prev) =>
      prev.includes(clientId)
        ? prev.filter((id) => id !== clientId)
        : [...prev, clientId]
    );
  };

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setSelectedClients(filteredClients.map((client) => client.id));
    } else {
      setSelectedClients([]);
    }
  };

  const handleDownload = () => {
    // Implement download functionality
    console.log("Download clicked");
  };

  const handleAddNewClient = () => {
    // Implement add new client functionality
    console.log("Add new client clicked");
  };

  const handleClientAction = (clientId: string) => {
    // Implement client action functionality (edit, delete, etc.)
    console.log("Client action clicked for:", clientId);
  };

  return (
    <ContentWrapper>
      <ClientContainer>
        <Title>Clients</Title>
        <BorderLine />
        <HeaderSection>
          <SearchSection>
            <SearchBar
              searchValue={searchValue}
              onSearchChange={handleSearchChange}
              placeholder="Search"
            />
          </SearchSection>

          <ActionButtons
            onDownload={handleDownload}
            onAddNewClient={handleAddNewClient}
          />
        </HeaderSection>

        <TableSection>
          <ClientTable
            clients={filteredClients}
            selectedClients={selectedClients}
            onSelectClient={handleSelectClient}
            onSelectAll={handleSelectAll}
            onClientAction={handleClientAction}
          />
        </TableSection>
      </ClientContainer>
    </ContentWrapper>
  );
};

export default ClientLists;
