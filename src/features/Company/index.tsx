/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { Delete, Edit, Visibility } from "@mui/icons-material";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import {
  Button,
  Checkbox,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { useEffect, useState } from "react";
import ContentWrapper from "../../components/ContentWrapper";
import { useSidebar } from "../../contexts/SidebarContext";
import { CompanyContainer, CompanyContext } from "../CompanySetup/styles";
import {
  ActionIconWrapper,
  BodyCell,
  HeaderCell,
  IconButtonWrapper,
  TableWrapper,
} from "./styles";

const Company: React.FC = () => {
  const [companies, setCompanies] = useState<CompanyModel[]>([]);
  const { expanded } = useSidebar();
  const [selectedCompanies, setSelectedCompanies] = useState<
    CompanyModel["companyId"][]
  >([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // const handleChangePage = (event: unknown, newPage: number) => {
  //     setPage(newPage);
  // };

  // const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
  //     setRowsPerPage(parseInt(event.target.value, 10));
  //     setPage(0);
  // };

  // const handleDelete = () => {
  //     setCompanies(companies.filter(company => !selectedCompanies.has(company.id)));
  //     setSelectedCompanies(new Set()); // Clear selected after deletion
  // };

  const handleSelectCompany = (id: CompanyModel["companyId"]) => {
    setSelectedCompanies((prevSelected) => {
      if (prevSelected.includes(id)) {
        return prevSelected.filter((companyId) => companyId !== id);
      } else {
        return [...prevSelected, id];
      }
    });
  };

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const allIds = companies.map((company) => company.companyId);
      setSelectedCompanies(allIds);
    } else {
      setSelectedCompanies([]);
    }
  };

  const getShortAddress = (address: CompanyModel["companyAddress"]) => {
    if (address) {
      return `${address[0].city}, ${address[0].state}, ${address[0].country}`;
    }
    return "";
  };

  return (
    <ContentWrapper>
      <CompanyContainer expanded={expanded}>
        <CompanyContext>
          <div>
            <div style={{ alignItems: "right" }}>
              <IconButton
                color="primary"
                onClick={() => alert("Add new company")}
              >
                <Edit />
              </IconButton>
              <IconButton
                color="secondary"
                onClick={() => alert("Export companies")}
              >
                <Visibility />
              </IconButton>
            </div>
            <TableWrapper>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <Checkbox
                        checked={selectedCompanies.length === companies.length}
                        indeterminate={
                          selectedCompanies.length > 0 &&
                          selectedCompanies.length < companies.length
                        }
                        onChange={handleSelectAll}
                        inputProps={{ "aria-label": "select all companies" }}
                      />
                    </TableCell>
                    <HeaderCell>Company Name</HeaderCell>
                    <HeaderCell>Industry</HeaderCell>
                    <HeaderCell>Location</HeaderCell>
                    <HeaderCell>Email</HeaderCell>
                    <HeaderCell>Phone</HeaderCell>
                    <HeaderCell>Actions</HeaderCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {companies
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((company) => (
                      <TableRow key={company.companyId}>
                        <TableCell>
                          <Checkbox
                            checked={selectedCompanies.some(
                              (id) => id === company.companyId,
                            )}
                            onChange={() =>
                              handleSelectCompany(company.companyId)
                            }
                            inputProps={{
                              "aria-labelledby": `checkbox-list-label-${company.companyId}`,
                            }}
                          />
                        </TableCell>
                        <BodyCell>{company.companyName}</BodyCell>
                        <BodyCell>{company.fid}</BodyCell>
                        <BodyCell>
                          {getShortAddress(company.companyAddress)}
                        </BodyCell>
                        <BodyCell>
                          <ActionIconWrapper>
                            <IconButtonWrapper
                              color="primary"
                              onClick={() =>
                                alert(`View company ${company.companyId}`)
                              }
                            >
                              <Visibility />
                            </IconButtonWrapper>
                            <PersonAddAlt1RoundedIcon
                              color="primary"
                              onClick={() =>
                                alert(`Edit company ${company.companyId}`)
                              }
                            >
                              {/* <Add /> */}
                            </PersonAddAlt1RoundedIcon>
                            <IconButtonWrapper
                              color="secondary"
                              onClick={() =>
                                alert(`Delete company ${company.companyId}`)
                              }
                            >
                              <Delete />
                            </IconButtonWrapper>
                          </ActionIconWrapper>
                        </BodyCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableWrapper>
          </div>
        </CompanyContext>
        <div
          style={{
            marginTop: 20,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Button
            variant="contained"
            color="primary"
            onClick={() => alert("Apply changes")}
          >
            Apply Changes
          </Button>
          <div>
            <Button
              variant="contained"
              color="primary"
              style={{ marginRight: 10 }}
              onClick={() => alert("Save")}
            >
              Save
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => alert("Cancel")}
            >
              Cancel
            </Button>
          </div>
        </div>
        {/* <FooterContainer>
            <Box style={{ display: 'flex', gap: '16px' }}>
              <FooterButton type="submit">Save</FooterButton>
            </Box>
          </FooterContainer> */}
      </CompanyContainer>
    </ContentWrapper>
  );
};

export default Company;
