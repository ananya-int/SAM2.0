import React, { useState } from "react";
import ContentWrapper from "../../components/ContentWrapper";
import {
  BorderLine,
  CompanyContainer,
  CompanyContext,
  CompanyForm,
  Title,
} from "../CompanySetup/styles";
import { Box, Divider, CircularProgress } from "@mui/material";
import { useSidebar } from "../../contexts/SidebarContext";
import { FormikField } from "../../components/InputText";
import { useFormik, FormikProps } from "formik";
import * as Yup from "yup";
import minus from "../../assets/minus.svg";
import plus from "../../assets/plus.svg";
import { DropdownButton } from "../../components/DropDownButton";
import Footer from "../../components/Footer";
import { updateCompanyById } from "../../services/company/Company.service";
import { useParams, useNavigate } from "react-router-dom";
import { useNotification } from "../../contexts/NotificationContext";
import { VALIDATION_TEXT } from "../../locales/en";

const provinceOptions = [
  { value: "1", label: "Alberta" },
  { value: "2", label: "British Columbia" },
  { value: "3", label: "Manitoba" },
];

const countryOptions = [
  { value: "US", label: "United States" },
  { value: "CA", label: "Canada" },
  { value: "IN", label: "India" },
  { value: "GB", label: "United Kingdom" },
  { value: "AU", label: "Australia" },
  { value: "DE", label: "Germany" },
  { value: "FR", label: "France" },
  { value: "JP", label: "Japan" },
  { value: "BR", label: "Brazil" },
  { value: "CN", label: "China" },
];
const languageOptions = [
  { value: "en", label: "English" },
  { value: "fr", label: "French" },
];

interface ContactFormValues {
  firstName: string;
  lastName: string;
  title: string;
  phone: string;
  cellularPhone: string;
  email: string;
  address: string;
  city: string;
  province: string;
  country: string;
  preferredLanguage: string;
}

const validationSchema = Yup.object({
  firstName: Yup.string()
    .matches(/^[a-zA-Z\s]+$/, VALIDATION_TEXT.invalidAlfaCharacter)
    .required(VALIDATION_TEXT.required),
  lastName: Yup.string()
    .matches(/^[a-zA-Z\s]+$/, VALIDATION_TEXT.invalidAlfaCharacter)
    .required(VALIDATION_TEXT.required),
  title: Yup.string().matches(
    /^[a-zA-Z\s]+$/,
    VALIDATION_TEXT.invalidAlfaCharacter,
  ),
  phone: Yup.string().matches(/^[0-9-]*$/, VALIDATION_TEXT.invalidNumber),
  cellularPhone: Yup.string()
    .matches(/^[0-9-]*$/, VALIDATION_TEXT.invalidNumber)
    .required(VALIDATION_TEXT.required),
  email: Yup.string()
    .email(VALIDATION_TEXT.email)
    .required(VALIDATION_TEXT.required),
  address: Yup.string().matches(
    /^[a-zA-Z0-9#.,\-/\s]+$/,
    VALIDATION_TEXT.invalidAlfanumeric,
  ),
  city: Yup.string().matches(
    /^[a-zA-Z\s]+$/,
    VALIDATION_TEXT.invalidAlfaCharacter,
  ),
  province: Yup.string(),
  country: Yup.string(),
  preferredLanguage: Yup.string(),
});

const initialValues: ContactFormValues = {
  firstName: "",
  lastName: "",
  title: "",
  phone: "",
  cellularPhone: "",
  email: "",
  address: "",
  city: "",
  province: "",
  country: "",
  preferredLanguage: "",
};

const ContactForm: React.FC<{ formik: FormikProps<ContactFormValues> }> = ({
  formik,
}) => (
  <CompanyForm>
    <FormikField
      label="First Name"
      name="firstName"
      placeholder="Type Here"
      formik={formik}
      isRequired
    />
    <Divider />
    <FormikField
      label="Last Name"
      name="lastName"
      placeholder="Type Here"
      formik={formik}
      isRequired
    />
    <Divider />
    <FormikField
      label="Title"
      name="title"
      placeholder="Type Here"
      formik={formik}
    />
    <Divider />
    <FormikField
      label="Work Phone"
      name="phone"
      placeholder="Type Here"
      formik={formik}
    />
    <Divider />
    <FormikField
      label="Cellular Phone"
      name="cellularPhone"
      placeholder="Type Here"
      formik={formik}
      isRequired
    />
    <Divider />
    <FormikField
      label="Email"
      name="email"
      placeholder="Type Here"
      formik={formik}
      isRequired
    />
    <Divider />
    <FormikField
      label="Address"
      name="address"
      placeholder="Type Here"
      formik={formik}
    />
    <Divider />
    <FormikField
      label="City"
      name="city"
      placeholder="Type Here"
      formik={formik}
    />
    <Divider />
    <DropdownButton
      id="province"
      label="Province"
      name="province"
      placeholder="Type Here"
      formik={formik}
      options={provinceOptions}
    />
    <Divider />
    <DropdownButton
      id="country"
      label="Country"
      name="country"
      placeholder="Type Here"
      formik={formik}
      options={countryOptions}
    />
    <Divider />
    <DropdownButton
      id="preferredLanguage"
      label="Preferred Language"
      name="preferredLanguage"
      placeholder="Type Here"
      formik={formik}
      options={languageOptions}
    />
    <Divider />
  </CompanyForm>
);

const CompanyContacts: React.FC = () => {
  const { expanded } = useSidebar();
  const { id } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();
  const [isLoading, setIsLoading] = useState(false);

  const [formVisibility, setFormVisibility] = useState({
    primary: true,
    secondary: false,
  });

  const primaryFormik = useFormik<ContactFormValues>({
    initialValues,
    validationSchema,
    onSubmit: () => {}, // Handled in handleSubmit
  });

  const secondaryFormik = useFormik<ContactFormValues>({
    initialValues,
    validationSchema,
    onSubmit: () => {}, // Handled in handleSubmit
  });

  const toggleVisibility = (form: "primary" | "secondary") => {
    setFormVisibility((prev) => ({
      ...prev,
      [form]: !prev[form],
    }));
  };

  const handleSubmit = async () => {
    if (!id) {
      showNotification("Company ID is missing", "error");
      return;
    }

    // Validate both forms
    const primaryErrors = await primaryFormik.validateForm();
    const secondaryErrors = await secondaryFormik.validateForm();

    // Check if there are any validation errors
    if (
      Object.keys(primaryErrors).length > 0 ||
      Object.keys(secondaryErrors).length > 0
    ) {
      showNotification("Please fill in all required fields correctly", "error");
      return;
    }

    try {
      setIsLoading(true);
      const contacts = [
        { contactType: "Primary", ...primaryFormik.values },
        { contactType: "Secondary", ...secondaryFormik.values },
      ];

      const response = await updateCompanyById({ companyId: id, contacts });
      if (response.statusCode === 200) {
        showNotification("Contacts updated successfully", "success");
        setTimeout(() => {
          navigate(`/company-billing/${id}`, { state: { contacts } });
        }, 2000);
      }
    } catch (error) {
      showNotification("Failed to update company contacts", "error");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <ContentWrapper>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="100vh"
        >
          <CircularProgress />
        </Box>
      </ContentWrapper>
    );
  }

  return (
    <ContentWrapper>
      <CompanyContainer expanded={expanded}>
        <Title>Company Set Up | Contacts</Title>
        <BorderLine />
        <CompanyContext>
          {/* Primary Contact */}
          <Box
            className="companyInfo"
            onClick={() => toggleVisibility("primary")}
            sx={{ cursor: "pointer" }}
          >
            <img
              src={formVisibility.primary ? minus : plus}
              alt={formVisibility.primary ? "minus Icon" : "plus Icon"}
              className="minusIcon"
            />
            Primary Contact
          </Box>
          {formVisibility.primary && <ContactForm formik={primaryFormik} />}

          {/* Secondary Contact */}
          <Box
            className="companyInfo"
            onClick={() => toggleVisibility("secondary")}
            sx={{ cursor: "pointer" }}
          >
            <img
              src={formVisibility.secondary ? minus : plus}
              alt={formVisibility.secondary ? "minus Icon" : "plus Icon"}
              className="minusIcon"
            />
            Secondary Contact
          </Box>
          {formVisibility.secondary && <ContactForm formik={secondaryFormik} />}
        </CompanyContext>
        <Footer
          onApplyChanges={handleSubmit}
          onSave={handleSubmit}
          onCancel={() => {
            primaryFormik.resetForm();
            secondaryFormik.resetForm();
            showNotification("Form has been reset", "info");
          }}
          pageNumber={2}
          totalPages={5}
          navigateBackTo={"/company-setup"}
          navigateForwardTo={"/company-billing"}
          navigateToLast={"/company-workplace-v2"}
          navigateToFirst={"/company-setup"}
        />
      </CompanyContainer>
    </ContentWrapper>
  );
};

export default CompanyContacts;
