import React from "react";
import { Divider } from "@mui/material";
import Box from "@mui/material/Box";
import { useFormik } from "formik";
import * as Yup from "yup";
import minus from "../../assets/minus.svg";
import ContentWrapper from "../../components/ContentWrapper";
import { DropdownButton } from "../../components/DropDownButton";
import Footer from "../../components/Footer";
import { FormikField } from "../../components/InputText";
import { RadioButton } from "../../components/RadioButton";
import { useSidebar } from "../../contexts/SidebarContext";
import { useNotification } from "../../contexts/NotificationContext";
import {
  BorderLine,
  CompanyContainer,
  CompanyContext,
  CompanyForm,
  CustomButtonContainer,
  Title,
} from "./styles";

import { useNavigate } from "react-router-dom";
import { addCompany } from "../../services/company/Company.service";
import { CustomButton } from "../CompanyWorkplace/styles";
import { VALIDATION_TEXT } from "../../locales/en";

const validationSchema = Yup.object({
  companyName: Yup.string()
    .matches(/^[a-zA-Z0-9&.,\-\s]+$/, VALIDATION_TEXT.invalidAlfanumeric)
    .required(VALIDATION_TEXT.required),
  companyAddress: Yup.string()
    .matches(/^[a-zA-Z0-9#.,\-/\s]+$/, VALIDATION_TEXT.invalidAlfanumeric)
    .required(VALIDATION_TEXT.required),
  city: Yup.string()
    .matches(/^[a-zA-Z\s]+$/, VALIDATION_TEXT.invalidAlfaCharacter)
    .required(VALIDATION_TEXT.required),
  province: Yup.string()
    .matches(/^[a-zA-Z\s]+$/, VALIDATION_TEXT.invalidAlfaCharacter)
    .required(VALIDATION_TEXT.required),
  country: Yup.string()
    .matches(/^[a-zA-Z\s]+$/, VALIDATION_TEXT.invalidAlfaCharacter)
    .required(VALIDATION_TEXT.required),
  postalCode: Yup.string()
    .matches(/^[a-zA-Z0-9#.,\-/\s]+$/, VALIDATION_TEXT.invalidAlfanumeric)
    .required(VALIDATION_TEXT.required),
  numberOfEmployees: Yup.number()
    .typeError(VALIDATION_TEXT.invalidNumber)
    .required(VALIDATION_TEXT.required)
    .min(1, VALIDATION_TEXT.minLength(1)),
  industry: Yup.string()
    .matches(/^[a-zA-Z&\-,.\s]+$/, VALIDATION_TEXT.invalidAlfaCharacter)
    .nullable(),
  companyDescription: Yup.string()
    .max(1000, VALIDATION_TEXT.maxLength(1000))
    .nullable(),
  organizationType: Yup.string().required(VALIDATION_TEXT.required),
  totalNumberOfLocations: Yup.number()
    .typeError(VALIDATION_TEXT.invalidNumber)
    .nullable(),
});

const initialValues = {
  companyName: "",
  companyAddress: "",
  city: "",
  province: "",
  country: "",
  postalCode: "",
  website: "",
  numberOfEmployees: null,
  industry: "",
  businessDescription: "",
  organizationType: "",
  totalNumberOfLocations: null,
  companyDescription: "",
  typesOfBuildings: "",
  unionized: null,
};

const organizationOptions = [
  { value: "privateForProfit", label: "Private for-profit" },
  { value: "nonProfit", label: "Non-profit" },
  { value: "publicSector", label: "Public sector" },
];

const CompanySetup = () => {
  const navigate = useNavigate();
  const { expanded } = useSidebar();
  const { showNotification } = useNotification();

  interface FormValues {
    companyName: string | null;
    companyAddress: string | null;
    city: string | null;
    province: string | null;
    country: string | null;
    postalCode: string | null;
    website?: string | null;
    numberOfEmployees: number | null;
    industry?: string | null;
    businessDescription?: string | null;
    organizationType: string | null;
    totalNumberOfLocations?: number | null;
    companyDescription?: string | null;
    typesOfBuildings?: string | null;
    unionized?: boolean | null;
  }

  const addCompanyHandler = async (values: FormValues): Promise<void> => {
    const addCompanyData: companyPayload = {
      companyName: values.companyName || "",
      companyDescription: values.companyDescription || "",
      companyAddress: [
        {
          address1: values.companyAddress || "",
          city: values.city || "",
          province: values.province || "",
          country: values.country || "",
          zip: values.postalCode || "",
        },
      ],
      numberOfEmployees: values.numberOfEmployees || 0,
      industry: values.industry || "",
      organizationType: values.organizationType || "",
      totalNumberOfLocations: values.totalNumberOfLocations || 0,
      unionized: values.unionized || false,
      typesOfBuildings: values.typesOfBuildings || "",
    };

    try {
      const response = await addCompany(addCompanyData);

      if (response.statusCode === 201) {
        showNotification(
          response.message || "Company added successfully!",
          "success",
        );
        const companyId =
          (response.companyData && "companyId" in response.companyData
            ? (response.companyData as { companyId?: string }).companyId
            : "") || "";
        setTimeout(() => {
          navigate(`/company-contacts/${companyId}`);
        }, 3000);
      }
    } catch (error) {
      console.error("Error", error);
      showNotification("Failed to add company. Please try again.", "error");
    }
  };

  const formik = useFormik<FormValues>({
    initialValues,
    validationSchema,
    onSubmit: addCompanyHandler,
  });

  return (
    <ContentWrapper>
      <CompanyContainer expanded={expanded}>
        <Title>Company Set Up</Title>
        <BorderLine />
        <CompanyContext>
          <Box className="companyInfo">
            <img src={minus} alt="minus Icon" className="minusIcon" />
            <span>Company Information</span>
          </Box>
          <CompanyForm>
            <FormikField
              label="Company Name"
              name="companyName"
              placeholder="Type Here"
              formik={formik}
              isRequired
            />
            <Divider />
            <FormikField
              label="Company Address"
              name="companyAddress"
              placeholder="Type Here"
              formik={formik}
              isRequired
            />
            <Divider />
            <FormikField
              label="City"
              name="city"
              placeholder="Type Here"
              formik={formik}
              isRequired
            />
            <Divider />
            <FormikField
              label="Province"
              name="province"
              placeholder="Type Here"
              formik={formik}
              isRequired
            />
            <Divider />
            <FormikField
              label="Country"
              name="country"
              placeholder="Type Here"
              formik={formik}
              isRequired
            />
            <Divider />
            <FormikField
              label="Postal Code"
              name="postalCode"
              placeholder="Type Here"
              formik={formik}
              isRequired
            />
            <Divider />
            <FormikField
              label="Number of Employees"
              name="numberOfEmployees"
              placeholder="Type Here"
              formik={formik}
              isRequired
            />
            <Divider />
            <FormikField
              label="Industry"
              name="industry"
              placeholder="Type Here"
              formik={formik}
            />
            <Divider />
            <FormikField
              label="Description of Business Activity"
              name="companyDescription"
              placeholder="Type Here"
              formik={formik}
              multiline
              rows={4}
            />
            <Divider />
            <DropdownButton
              label="Organization Type "
              name="organizationType"
              formik={formik}
              options={organizationOptions}
              isRequired={true}
              labelText=" (select an organization type)"
            />
            <Divider />
            <FormikField
              label="Total number of company locations"
              name="totalNumberOfLocations"
              placeholder="Type Here"
              formik={formik}
            />
            <Divider />
            <Box className="form-row">
              <Box className="label">
                Are you unionized?<span style={{ color: "red" }}>*</span>
              </Box>
              <CustomButtonContainer>
                <CustomButton
                  onClick={() => formik.setFieldValue("unionized", true)}
                  selected={formik.values.unionized === true}
                >
                  Yes
                </CustomButton>
                <CustomButton
                  onClick={() => formik.setFieldValue("unionized", false)}
                  className={
                    formik.values.unionized === false ? "selected" : ""
                  }
                  selected={formik.values.unionized === false}
                >
                  No
                </CustomButton>
              </CustomButtonContainer>
            </Box>
            <Divider />
            <RadioButton
              formik={{
                ...formik,
                values: formik.values as unknown as {
                  [key: string]: string | number | boolean;
                },
              }}
            />
          </CompanyForm>
        </CompanyContext>
        <Footer
          onApplyChanges={formik.submitForm}
          onSave={formik.submitForm}
          onCancel={() => formik.resetForm()}
          pageNumber={1}
          totalPages={5}
          navigateBackTo={""}
          navigateForwardTo={"/company-contacts"}
          navigateToLast={"/company-workplace-v2"}
        />
      </CompanyContainer>
    </ContentWrapper>
  );
};

export default CompanySetup;
