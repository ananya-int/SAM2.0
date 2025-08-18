import React from "react";
import ContentWrapper from "../../components/ContentWrapper";
import {
  BorderLine,
  CompanyContainer,
  CompanyContext,
  CompanyForm,
  Title,
} from "../CompanySetup/styles";
import { Box, Divider } from "@mui/material";
import { useSidebar } from "../../contexts/SidebarContext";
import { CustomButton, CustomButtonContainer } from "./styles";
import { useFormik } from "formik";
import { FormikField } from "../../components/InputText";
import Footer from "../../components/Footer";
import { updateCompanyById } from "../../services/company/Company.service";
import { useParams, useNavigate } from "react-router-dom";
import { useNotification } from "../../contexts/NotificationContext";

// Define a type for form values

const exposureFields: { label: string; field: keyof FormValues }[] = [
  { label: "Exposure to Noise (above 85db)", field: "exposureToNoise" },
  { label: "Exposure to Air Contaminants", field: "exposureToAirContaminants" },
  { label: "Exposure to Heavy Work", field: "exposureToHeavyWork" },
  { label: "Exposure to Shift Work", field: "exposureToShiftWork" },
  { label: "Exposure to Job Rotation", field: "exposureToJobRotation" },
  { label: "Exposure to Harsh Environments", field: "exposureToHarshEnv" },
  { label: "Exposure to Other Contaminants", field: "exposureToOther" },
  { label: "Exposure to Extreme Temperatures", field: "exposureToExtremeTemp" },
  { label: "Do you have Job Descriptions?", field: "doHaveJobDescription" },
  {
    label: "Do you have Physical Demand Analyses?",
    field: "doHavePhysicalDemand",
  },
];
const initialValues = {
  exposureToNoise: null,
  exposureToAirContaminants: null,
  exposureToHeavyWork: null,
  exposureToShiftWork: null,
  exposureToJobRotation: null,
  exposureToHarshEnv: null,
  exposureToOther: null,
  exposureToExtremeTemp: null,
  doHaveJobDescription: null,
  doHavePhysicalDemand: null,
  additionalComments: "",
};
const CompanyWorkplace = () => {
  const { expanded } = useSidebar();
  const { id } = useParams();
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const formik = useFormik<FormValues>({
    initialValues,
    onSubmit: async (values) => {
      if (!id) {
        showNotification("Company ID is missing", "error");
        return;
      }
      try {
        const metadata = Object.entries(values).map(([key, value]) => ({
          key,
          value: value === null ? "" : value,
        }));
        const response = await updateCompanyById({
          companyId: id,
          metaData: metadata,
        });
        if (response.statusCode === 200) {
          showNotification(
            "Workplace information updated successfully",
            "success",
          );
          setTimeout(() => {
            navigate(`/company-workplace-v2/${id}`, { state: { metadata } });
          }, 2000);
        } else {
          showNotification(
            response.message || "Failed to update workplace information",
            "error",
          );
        }
      } catch (error) {
        showNotification("Failed to update workplace information", "error");
      }
    },
  });

  const handleButtonClick = (field: keyof FormValues, value: boolean) => {
    formik.setFieldValue(field, value);
  };
  return (
    <ContentWrapper>
      <CompanyContainer expanded={expanded}>
        <Title>Company Set Up | Your Workplace </Title>
        <BorderLine />

        <CompanyContext style={{ marginTop: "25px" }}>
          <CompanyForm>
            {exposureFields.map((field) => (
              <>
                <Box key={field.field} className="form-row">
                  <Box className="label">{field.label}</Box>
                  <CustomButtonContainer className="form-row-left-field">
                    <CustomButton
                      onClick={() => handleButtonClick(field.field, true)}
                      selected={formik.values[field.field] === true}
                    >
                      Yes
                    </CustomButton>

                    <CustomButton
                      onClick={() => handleButtonClick(field.field, false)}
                      selected={formik.values[field.field] === false}
                    >
                      No
                    </CustomButton>
                  </CustomButtonContainer>
                </Box>
                <Divider />
              </>
            ))}
            <FormikField
              label="Additional Comments"
              name="additionalComments"
              placeholder="Type Here"
              formik={formik}
            />

            <Divider />
          </CompanyForm>
        </CompanyContext>
        {/* Footer Section */}
        <Footer
          onApplyChanges={formik.submitForm}
          onSave={formik.submitForm}
          onCancel={() => formik.resetForm()}
          pageNumber={4} // Replace with dynamic page number
          totalPages={5} // Replace with dynamic total pages
          navigateBackTo={"/company-billing"}
          navigateForwardTo={"/company-workplace-v2"}
          navigateToLast={"/company-workplace-v2"}
          navigateToFirst={"/company-setup"}
        />
      </CompanyContainer>
    </ContentWrapper>
  );
};

export default CompanyWorkplace;
