/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Box } from "@mui/material";
import ContentWrapper from "../../components/ContentWrapper";
import {
  CompanyContainer,
  CompanyContext,
  FooterButton,
  FooterContainer,
  Title,
} from "../CompanySetup/styles";
import { useSidebar } from "../../contexts/SidebarContext";
import { useState } from "react";
import minus from "../../assets/minus.svg";
import plus from "../../assets/plus.svg";
import EditableField from "./EditableField";
import {
  ButtonAction,
  CompanyOverviewForm,
  GenericFormContainer,
} from "./styles";
import { useNavigate, useParams } from "react-router-dom";
import { getCompanyById } from "../../services/company/Company.service";

const CompanyOverview = () => {
  const { expanded } = useSidebar();
  const navigate = useNavigate();
  const { id } = useParams();

  // State to manage visibility and edit mode of forms with the correct type
  const [formState, setFormState] = useState<FormStateGeneral>({
    contacts: {
      isVisible: true,
      isEditing: false,
      data: {
        primaryContact: {
          firstName: "Jasper",
          lastName: "Johnson",
          title: "Director of HR",
          workPhone: "416-123-4567 x123",
          cellularPhone: "416-223-4567",
          faxNumber: "23223",
          email: "jasperjohnson@xyzcompany.com",
          address: "123 Wherever Street, Unit 17",
          city: "Anywheresville",
          province: "exdr",
          country: "derf",
          website: "sddd",
          preferredLanguage: "sss",
        },
        secondaryContact: {
          firstName: "Jasper",
          lastName: "Johnson",
          title: "Director of HR",
          workPhone: "416-123-4567 x123",
          cellularPhone: "416-223-4567",
          faxNumber: "23223",
          email: "jasperjohnson@xyzcompany.com",
          address: "123 Wherever Street, Unit 17",
          city: "Anywheresville",
          province: "exdr",
          country: "derf",
          website: "sddd",
          preferredLanguage: "sss",
        },
      },
    },
    billing: {
      isVisible: false,
      isEditing: false,
      data: {
        firstName: "Jasper",
        address: "123 Wherever Street, Unit 17",
        lastName: "Johnson",
        city: "Anywheresville",
        title: "Director of HR",
        country: "Canada",
        workPhone: "416-123-4567 x123",
        province: "Ontario",
        cellularPhone: "416-223-4567",
        website: "www.xyzcompany.com",
        faxNumber: "416-223-4567",
        preferredLanguage: "English",
        "E-mail": "jasperjohnson@xyzcompany.com",
      },
    },
    parentCompany: {
      isVisible: false,
      isEditing: false,
      data: {
        parentCompany: "no data available",
      },
    },
    payment: {
      isVisible: false,
      isEditing: false,
      data: {
        payment: "cheque",
      },
    },
    workplaceInformationParent: {
      isVisible: false,
      isEditing: false,
      data: {
        workplaceInformationParent: "No data available",
      },
    },
    subsidiaryCompany: {
      isVisible: false,
      isEditing: false,
      data: {
        subsidiaryCompany: "No data available",
      },
    },
    workplaceInformationSubsidiary: {
      isVisible: false,
      isEditing: false,
      data: {
        "Exposure to Noise": "yes",
        "Exposure to Other contaminants": "yes",
        "Exposure to Air Contaminants": "yes",
        "Exposure to Air Contaminants ": "no",
        "Exposure to Heavy Work": "yes",
        "Exposure to Extreme Temperatures": "yes",
        "Difficult Shift Works": "yes",
        "Has a Job Description": "yes",
        "Exposure to Job Rotations": "yes",
        "Has Physical Demand Analyses": "yes",
        "Exposure to Harsh Environments": "yes",
        "Has a List of Essential Job Tasks": "yes",
      },
    },
    insuranceCoverage: {
      isVisible: false,
      isEditing: false,
      data: {
        "An Internal Occupational Health Department?": "no",
        "An External Occupational Health Service Providers?":
          "123 Occupational Health",
        "Short Term Disability (STD) coverage?": "Yes",
        "Name of STD Insurer?": "Short Term Insurance Co.",
        "Long Term Disability Coverage?": "Yes",
        "Name of LTD Insurer?": "Long Term Insurance Co.",
        "Workers Compensation Coverage?": "Yes",
        "Employee/Family Assistance Program (EAP)?": "Yes",
        "Name of EFAP Provider": "Employee Assistance Co.",
        "Is there any other information that would be helpful?":
          "Lorem ipsum sit dolor amet.",
      },
    },
  });

  React.useEffect(() => {
    if (!id) return;
    const fetchCompany = async () => {
      const response = await getCompanyById(id);
      if (response && response.statusCode === 200 && response.companyData) {
        const contacts = response.companyData.contacts || [];
        const primary =
          contacts.find((c: any) => c.contactType === "Primary") || {};
        const secondary =
          contacts.find((c: any) => c.contactType === "Secondary") || {};
        const billing =
          contacts.find((c: any) => c.contactType === "Billing") || {};
        setFormState((prev) => ({
          ...prev,
          contacts: {
            ...prev.contacts,
            data: {
              primaryContact: {
                firstName: primary.firstName || "",
                lastName: primary.lastName || "",
                title: primary.title || "",
                workPhone: primary.workPhone || "",
                cellularPhone: primary.cellularPhone || "",
                faxNumber: primary.faxNumber || "",
                email: primary.email || "",
                address: primary.address || "",
                city: primary.city || "",
                province: primary.province || "",
                country: primary.country || "",
                website: primary.website || "",
                preferredLanguage: primary.preferredLanguage || "",
              },
              secondaryContact: {
                firstName: secondary.firstName || "",
                lastName: secondary.lastName || "",
                title: secondary.title || "",
                workPhone: secondary.workPhone || "",
                cellularPhone: secondary.cellularPhone || "",
                faxNumber: secondary.faxNumber || "",
                email: secondary.email || "",
                address: secondary.address || "",
                city: secondary.city || "",
                province: secondary.province || "",
                country: secondary.country || "",
                website: secondary.website || "",
                preferredLanguage: secondary.preferredLanguage || "",
              },
            },
          },
          billing: {
            ...prev.billing,
            data: {
              firstName: billing.firstName || "",
              lastName: billing.lastName || "",
              title: billing.title || "",
              workPhone: billing.workPhone || "",
              cellularPhone: billing.cellularPhone || "",
              faxNumber: billing.faxNumber || "",
              email: billing.email || "",
              address: billing.address || "",
              city: billing.city || "",
              province: billing.province || "",
              country: billing.country || "",
              website: billing.website || "",
              preferredLanguage: billing.preferredLanguage || "",
            },
          },
        }));
      }
    };
    fetchCompany();
  }, [id]);

  // Generic toggle function for visibility
  const toggleVisibility = (form: keyof FormState) => {
    setFormState((prev) => ({
      ...prev,
      [form]: {
        ...prev[form],
        isVisible: !prev[form].isVisible,
      },
    }));
  };

  // Generic toggle function for edit mode
  const toggleEditMode = (section: keyof FormState) => {
    setFormState((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        isEditing: !prev[section].isEditing,
      },
    }));
  };

  // Generic field change handler
  const handleFieldChange = (
    section: keyof FormState,
    field: string,
    value: string,
  ) => {
    setFormState((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        data: {
          ...prev[section].data,
          [field]: value,
        },
      },
    }));
  };

  // Generic contact change handler
  const handleContactChange = (
    section: keyof FormStateContacts,
    field: string,
    key: string,
    value: string,
  ) => {
    setFormState((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        data: {
          ...prev[section].data,
          [field]: {
            ...(typeof prev[section].data[field] === "object"
              ? prev[section].data[field]
              : {}),
            [key]: value,
          },
        },
      },
    }));
  };

  // Dynamic function to render editable fields
  const renderEditableFields = (section: keyof FormState) => {
    const data = formState[section].data;
    let fields = Object.keys(data);
    const dataLength = fields.length;

    // Check if the length is odd, if so add an empty element for layout purposes
    // but do not render it in the edit mode
    if (dataLength % 2 !== 0 && !formState[section].isEditing) {
      fields = [...fields, ""]; // Add an empty string as a placeholder if not in editing mode
    }

    return fields.map((field) => (
      <EditableField
        key={field}
        label={field
          .replace(/([A-Z])/g, " $1")
          .replace(/\b\w/g, (char) => char.toUpperCase())} // Format field labels (e.g., "workPhone" -> "Work Phone")
        value={data[field]}
        isEditing={formState[section].isEditing}
        onChange={(e: any) => handleFieldChange(section, field, e.target.value)}
        customClass={
          section !== "insuranceCoverage" ? "width-50" : "insuranceCoverageDiv"
        }
      />
    ));
  };

  const renderEditableContacts = (
    section: keyof FormStateContacts,
    contactType: string,
  ) => {
    const contactsData = formState[section].data[contactType];
    const fields: string[] = Object.keys(contactsData);
    const dataLength = fields.length;
    // Ensure even number of fields for layout purposes
    if (dataLength % 2 !== 0 && !formState[section].isEditing) {
      fields.push(""); // Placeholder if not in editing mode
    }
    return fields.map((key) =>
      key === "" ? null : (
        <EditableField
          key={`${contactType}-${key}`}
          label={`${key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase())}`}
          value={typeof contactsData === "object" ? contactsData[key] : ""}
          isEditing={formState[section].isEditing}
          onChange={(e: any) =>
            handleContactChange(
              section as keyof FormStateContacts,
              contactType,
              key,
              e.target.value,
            )
          }
        />
      ),
    );
  };

  const renderSection = (section: keyof FormState, title: string) => (
    <>
      <Box className="companyInfo" onClick={() => toggleVisibility(section)}>
        <img
          src={formState[section].isVisible ? minus : plus}
          alt={formState[section].isVisible ? "minus Icon" : "plus Icon"}
          className="minusIcon"
        />
        <span>{title}</span>
      </Box>
      <Box>
        {formState[section].isVisible && (
          <>
            <ButtonAction
              expanded={expanded}
              onClick={() => toggleEditMode(section)}
            >
              {formState[section].isEditing ? "Save" : "Edit"}
            </ButtonAction>
            <CompanyOverviewForm>
              <GenericFormContainer className="display-flex">
                {renderEditableFields(section as keyof FormState)}
              </GenericFormContainer>
            </CompanyOverviewForm>
          </>
        )}
      </Box>
    </>
  );

  const renderSectionContact = (
    section: keyof FormStateContacts,
    title: string,
  ) => (
    <>
      <Box
        className="companyInfo"
        onClick={() => toggleVisibility(section as keyof FormState)}
      >
        <img
          src={formState[section].isVisible ? minus : plus}
          alt={formState[section].isVisible ? "minus Icon" : "plus Icon"}
          className="minusIcon"
        />
        <span>{title}</span>
      </Box>
      <Box>
        {formState[section].isVisible && (
          <>
            <ButtonAction
              expanded={expanded}
              onClick={() => toggleEditMode(section as keyof FormState)}
            >
              {formState[section].isEditing ? "Save" : "Edit"}
            </ButtonAction>
            <CompanyOverviewForm>
              <div className="display-flex">
                <div className="width-50">
                  <Box className="header">Primary Contact</Box>
                  {renderEditableContacts(
                    section as keyof FormStateContacts,
                    "primaryContact",
                  )}
                </div>
                <div className="width-50">
                  <Box className="header">Secondary Contact</Box>
                  {renderEditableContacts(
                    section as keyof FormStateContacts,
                    "secondaryContact",
                  )}
                </div>
              </div>
            </CompanyOverviewForm>
          </>
        )}
      </Box>
    </>
  );

  return (
    <ContentWrapper>
      <CompanyContainer expanded={expanded}>
        <Title>Company Set Up | XYZ Company</Title>
        <CompanyContext>
          {renderSectionContact("contacts", "Contacts")}
          {renderSection("billing", "Billing Contact")}
          {renderSection("parentCompany", "Parent Company Information")}
          {renderSection(
            "workplaceInformationParent",
            "Workplace Information - Parent Company",
          )}
          {renderSection("subsidiaryCompany", "Subsidiary Company")}
          {renderSection(
            "workplaceInformationSubsidiary",
            "Workplace Information - Subsidiary Company",
          )}
          {renderSection("insuranceCoverage", "Insurance Coverage")}
        </CompanyContext>

        <FooterContainer>
          <Box style={{ display: "flex", gap: "16px" }}>
            <FooterButton
              type="submit"
              onClick={() => navigate("/company-end")}
            >
              Save
            </FooterButton>
          </Box>
        </FooterContainer>
      </CompanyContainer>
    </ContentWrapper>
  );
};

export default CompanyOverview;
