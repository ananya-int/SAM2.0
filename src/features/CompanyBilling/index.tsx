import React, { useEffect, useState } from "react";
import ContentWrapper from "../../components/ContentWrapper";
import {
  BorderLine,
  CompanyContainer,
  CompanyContext,
  CompanyForm,
  Title,
} from "../CompanySetup/styles";
import {
  Box,
  CircularProgress,
  Divider,
  FormControlLabel,
  RadioGroup,
} from "@mui/material";
import { useSidebar } from "../../contexts/SidebarContext";
import { FormikField } from "../../components/InputText";
import { useFormik } from "formik";
import * as Yup from "yup";
import minus from "../../assets/minus.svg";
import plus from "../../assets/plus.svg";
import Footer from "../../components/Footer";
import { CustomRadioButton } from "../../components/InputText/styles";
import { DropdownButton } from "../../components/DropDownButton";
import styles from "./style.module.css";
import { updateCompanyById } from "../../services/company/Company.service";
import { useParams, useNavigate, useLocation } from "react-router-dom";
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
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "zh", label: "Chinese" },
  { value: "hi", label: "Hindi" },
  { value: "ja", label: "Japanese" },
  { value: "pt", label: "Portuguese" },
  { value: "ar", label: "Arabic" },
  { value: "ru", label: "Russian" },
];

// Updated Validation Schema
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
  workPhone: Yup.string().matches(/^[0-9-]*$/, VALIDATION_TEXT.invalidNumber),
  cellularPhone: Yup.string()
    .matches(/^[0-9-]*$/, VALIDATION_TEXT.invalidNumber)
    .required(VALIDATION_TEXT.required),
  faxNumber: Yup.string().matches(/^[0-9-]*$/, VALIDATION_TEXT.invalidNumber),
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

// Initial Values
const primaryInitialValues = {
  firstName: "",
  lastName: "",
  title: "",
  workPhone: "",
  cellularPhone: "",
  faxNumber: "",
  email: "",
  address: "",
  city: "",
  province: "",
  country: "",
  preferredLanguage: "",
  paymentMethod: "",
};

const CompanyBilling = () => {
  const { expanded } = useSidebar();
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { showNotification } = useNotification();
  const [isLoading, setIsLoading] = useState(false);
  // Extend ContactModel to include paymentMethod
  type ContactModel = {
    firstName?: string;
    lastName?: string;
    title?: string;
    workPhone?: string;
    cellularPhone?: string;
    faxNumber?: string;
    email?: string;
    address?: string;
    city?: string;
    province?: string;
    country?: string;
    preferredLanguage?: string;
    contactType?: string;
    paymentMethod?: string; // <-- Add this line
  };

  const [billingContacts, setBillingContacts] = useState<ContactModel[]>([]);

  // Get contacts from location.state if present
  const contactsFromState = location.state?.contacts;

  const [formVisibility, setFormVisibility] = useState({
    billing: true,
    payment: false,
  });

  const handleSubmit = async () => {
    if (!id) {
      showNotification("Company ID is missing", "error");
      return;
    }
    const errors = await billingFormik.validateForm();
    if (Object.keys(errors).length > 0) {
      showNotification("Please fill in all required fields correctly", "error");
      return;
    }
    try {
      setIsLoading(true);
      let contacts = [];
      if (contactsFromState && Array.isArray(contactsFromState)) {
        contacts = contactsFromState.filter((c) => c.contactType !== "Billing");
      }
      // Remove paymentMethod from the Billing contact before pushing to contacts
      contacts.push({
        contactType: "Billing",
        ...billingFormik.values,
      });

      console.log("contacts", contacts, contactsFromState);

      const response = await updateCompanyById({
        companyId: id,
        contacts,
        paymentMethod: billingFormik.values.paymentMethod,
      });
      if (response.statusCode === 200) {
        showNotification("Billing contact updated successfully", "success");
        setTimeout(() => {
          navigate(`/company-workplace/${id}`);
        }, 2000);
      } else {
        showNotification(
          response.message || "Failed to update billing contact",
          "error",
        );
      }
    } catch (error) {
      showNotification("Failed to update billing contact", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const billingFormik = useFormik({
    initialValues: primaryInitialValues,
    validationSchema,
    onSubmit: handleSubmit, // handled in handleSubmit
  });

  console.log("billingFormik", billingFormik.values, billingContacts);

  const toggleVisibility = (form: "billing" | "payment") => {
    setFormVisibility((prev) => ({
      ...prev,
      [form]: !prev[form],
    }));
  };

  const handlePaymentMethodChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    billingFormik.setFieldValue("paymentMethod", event.target.value);
  };

  useEffect(() => {
    // If contacts are passed from CompanyContacts, set them to the formik values
    if (contactsFromState && contactsFromState.length > 0) {
      const contactsArr = contactsFromState as ContactModel[];
      const billingContact: ContactModel | undefined = contactsArr.find(
        (contact: ContactModel) => contact.contactType === "Billing",
      );
      if (billingContact) {
        billingFormik.setValues({
          firstName: billingContact.firstName ?? "",
          lastName: billingContact.lastName ?? "",
          title: billingContact.title ?? "",
          workPhone: billingContact.workPhone ?? "",
          cellularPhone: billingContact.cellularPhone ?? "",
          faxNumber: billingContact.faxNumber ?? "",
          email: billingContact.email ?? "",
          address: billingContact.address ?? "",
          city: billingContact.city ?? "",
          province: billingContact.province ?? "",
          country: billingContact.country ?? "",
          preferredLanguage: billingContact.preferredLanguage ?? "",
          paymentMethod: billingContact.paymentMethod ?? "",
        });
      }
    }
  }, [contactsFromState, billingFormik]);

  useEffect(() => {
    setBillingContacts([{ contactType: "billing", ...billingFormik.values }]);
  }, [billingFormik.values]);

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
        <Title>Company Set Up | Billing</Title>
        <BorderLine />

        <CompanyContext>
          <Box
            className="companyInfo"
            onClick={() => toggleVisibility("billing")}
          >
            <img
              src={formVisibility.billing ? minus : plus}
              alt={formVisibility.billing ? "minus Icon" : "plus Icon"}
              className="minusIcon"
            />
            Billing Contact
          </Box>
          {formVisibility.billing && (
            <ContactBillingForm formik={billingFormik} />
          )}

          <Box
            className="companyInfo"
            onClick={() => toggleVisibility("payment")}
          >
            <img
              src={formVisibility.payment ? minus : plus}
              alt={formVisibility.payment ? "minus Icon" : "plus Icon"}
              className="minusIcon"
            />
            Payment Information
          </Box>
          {formVisibility.payment && (
            <Box style={{ padding: "10px", marginTop: "-30px" }}>
              <RadioGroup
                value={billingFormik.values.paymentMethod}
                onChange={handlePaymentMethodChange}
                row
                style={{ justifyContent: "flex-end" }}
              >
                <FormControlLabel
                  value="directDeposit"
                  control={<CustomRadioButton />}
                  label="Direct Deposit"
                  className={styles["form-label-margin"]}
                />
                <FormControlLabel
                  value="cheque"
                  control={<CustomRadioButton />}
                  label="Cheque"
                  className={styles["form-label-margin"]}
                />
                <FormControlLabel
                  value="creditCard"
                  control={<CustomRadioButton />}
                  label="Credit Card"
                  className={styles["form-label-margin"]}
                />
              </RadioGroup>
            </Box>
          )}
        </CompanyContext>
        <Footer
          onApplyChanges={billingFormik.submitForm}
          onSave={billingFormik.submitForm}
          onCancel={() => {
            billingFormik.resetForm();
            showNotification("Form has been reset", "info");
          }}
          pageNumber={3}
          totalPages={5}
          navigateBackTo={"/company-contacts"}
          navigateForwardTo={"/company-workplace"}
          navigateToLast={"/company-workplace-v2"}
          navigateToFirst={"/company-setup"}
        />
      </CompanyContainer>
    </ContentWrapper>
  );
};

import { FormikProps } from "formik";

interface BillingFormValues {
  firstName: string;
  lastName: string;
  title: string;
  workPhone: string;
  cellularPhone: string;
  faxNumber: string;
  email: string;
  address: string;
  city: string;
  province: string;
  country: string;
  preferredLanguage: string;
  paymentMethod: string;
  [key: string]: string | number | boolean;
}

const ContactBillingForm = ({
  formik,
}: {
  formik: FormikProps<BillingFormValues>;
}) => (
  <CompanyForm>
    <FormikField
      label="First Name"
      name="firstName"
      placeholder="Type Here"
      formik={formik}
      isRequired
      className="form-row-left-field"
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
      name="workPhone"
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

export default CompanyBilling;
