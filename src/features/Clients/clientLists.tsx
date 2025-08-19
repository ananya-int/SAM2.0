import React, { useState, useEffect } from "react";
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
import { getAllCompanyList } from "../../services/company/Company.service";

// Function to transform company data to client data format
const transformCompanyToClient = (company: CompanyModel): ClientData => {
  // Get the first contact if available
  const firstContact =
    company.contacts && company.contacts.length > 0
      ? (company.contacts[0] as {
          phone?: string;
          cellularPhone?: string;
          emailAddress?: string;
          email?: string;
        })
      : null;

  return {
    id: company.companyId || "N/A",
    businessName: company.companyName || "N/A",
    numberOfEmployees: company.numberOfEmployees || 0,
    phoneNumber: firstContact?.phone || firstContact?.cellularPhone || "N/A",
    emailAddress: firstContact?.emailAddress || firstContact?.email || "N/A",
    clientType: company.organizationType || "N/A",
    status: company.active ? "Active" : "Inactive",
  };
};

const ClientLists = () => {
  const [searchValue, setSearchValue] = useState("");
  const [selectedClients, setSelectedClients] = useState<string[]>([]);
  const [clients, setClients] = useState<ClientData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch companies from API on component mount
  useEffect(() => {
    const fetchCompanies = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await getAllCompanyList();
        // console.log("getAllCompanyList API Response:", response);
        // console.log("Response type:", typeof response);
        // console.log("Response keys:", Object.keys(response || {}));
        // console.log("CompanyData:", response?.companyData);
        // console.log("CompanyData type:", typeof response?.companyData);
        // console.log("CompanyData length:", response?.companyData?.length);

        if (
          response &&
          response.statusCode === 200 &&
          response.companyData &&
          Array.isArray(response.companyData)
        ) {
          // console.log("All conditions passed, transforming data...");
          // Transform company data to client data format
          const transformedClients = response.companyData.map(
            transformCompanyToClient
          );
          setClients(transformedClients);
          // console.log("Transformed Clients Data:", transformedClients);
        } else {
          const errorMessage = response?.message || "Failed to fetch companies";
          console.error("API Response Error:", {
            statusCode: response?.statusCode,
            message: response?.message,
            hasCompanyData: !!response?.companyData,
            isArray: Array.isArray(response?.companyData),
          });
          setError(errorMessage);
          setClients([]);
        }
      } catch (error) {
        console.error("Error calling getAllCompanyList API:", error);
        setError("Failed to fetch companies. Please try again.");
        setClients([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  // Filter clients based on search value
  const filteredClients = clients.filter(
    (client) =>
      client.businessName?.toLowerCase().includes(searchValue.toLowerCase()) ||
      client.emailAddress?.toLowerCase().includes(searchValue.toLowerCase()) ||
      client.clientType?.toLowerCase().includes(searchValue.toLowerCase())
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
        <Title>Companies</Title>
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

        {/* Loading State */}
        {isLoading && (
          <div style={{ textAlign: "center", padding: "20px" }}>
            <p>Loading companies...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div style={{ textAlign: "center", padding: "20px", color: "red" }}>
            <p>Error: {error}</p>
          </div>
        )}

        {/* Client Table */}
        {!isLoading && !error && (
          <TableSection>
            <ClientTable
              clients={filteredClients}
              selectedClients={selectedClients}
              onSelectClient={handleSelectClient}
              onSelectAll={handleSelectAll}
              onClientAction={handleClientAction}
            />
          </TableSection>
        )}
      </ClientContainer>
    </ContentWrapper>
  );
};

export default ClientLists;
