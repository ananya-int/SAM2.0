import React from "react";
import ContentWrapper from "../../../components/ContentWrapper";
import {
  BorderLine,
  CompanyContainer,
  CompanyContext,
  CompanyForm,
  Title,
} from "../../CompanySetup/styles";
import { Box, Divider } from "@mui/material";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useSidebar } from "../../../contexts/SidebarContext";
import { CustomButton, CustomButtonContainer } from "../styles";
import { useFormik } from "formik";
import { FormikField } from "../../../components/InputText";
import Footer from "../../../components/Footer";
import { updateCompanyById } from "../../../services/company/Company.service";
import { useNotification } from "../../../contexts/NotificationContext";

const initialValues = {
  internalOccupational: null,
  externalOccupational: null,
  externalOccupationalProvider: "",
  STDCoverage: null,
  NameSTDInsurer: "",
  NameLTDInsurer: "",
  WorkerCompensationCoverage: null,
  EFAP: null,
  NameEFAP: "",
  otherHelpfulInformation: "",
};

const CompanyWorkplaceSecond = () => {
  const navigate = useNavigate();
  const { expanded } = useSidebar();
  const { id } = useParams();
  const { showNotification } = useNotification();
  const location = useLocation();

  const metadataFromState = location.state?.metadata;

  const formik = useFormik<WorkplaceFormValues>({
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
        let mergedMetadata = metadata;
        if (Array.isArray(metadataFromState)) {
          const stateMap = new Map(
            (metadataFromState as { key: string; value: string }[]).map(
              (item) => [item.key, item.value],
            ),
          );
          // Overwrite with current form values
          metadata.forEach((item: { key: string; value: string }) =>
            stateMap.set(item.key, item.value),
          );
          mergedMetadata = Array.from(stateMap.entries()).map(
            ([key, value]) => ({ key, value }),
          );
        }
        const response = await updateCompanyById({
          companyId: id,
          metaData: mergedMetadata,
        });
        if (response.statusCode === 200) {
          showNotification(
            "Workplace information updated successfully",
            "success",
          );
          setTimeout(() => {
            navigate(`/company-overview/${id}`);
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

  const handleButtonClick = (
    field: keyof WorkplaceFormValues,
    value: boolean,
  ) => {
    formik.setFieldValue(field, value);
  };

  return (
    <ContentWrapper>
      <CompanyContainer expanded={expanded}>
        <Title>Company Set Up | Your Workplace</Title>
        <BorderLine />

        <CompanyContext style={{ marginTop: "25px" }}>
          <CompanyForm>
            <Box className="form-row">
              <Box className="label">
                Do you have an Internal Occupational Health Department?
              </Box>
              <CustomButtonContainer className="form-row-left-field">
                <CustomButton
                  onClick={() =>
                    handleButtonClick("internalOccupational", true)
                  }
                  selected={formik.values["internalOccupational"] === true}
                >
                  Yes
                </CustomButton>
                <CustomButton
                  onClick={() =>
                    handleButtonClick("internalOccupational", false)
                  }
                  selected={formik.values["internalOccupational"] === false}
                >
                  No
                </CustomButton>
              </CustomButtonContainer>
            </Box>
            <Divider />
            <Box className="form-row">
              <Box className="label">
                Do you have an External Occupational Health Service providers?
              </Box>
              <CustomButtonContainer className="form-row-left-field">
                <CustomButton
                  onClick={() =>
                    handleButtonClick("externalOccupational", true)
                  }
                  selected={formik.values["externalOccupational"] === true}
                >
                  Yes
                </CustomButton>
                <CustomButton
                  onClick={() =>
                    handleButtonClick("externalOccupational", false)
                  }
                  selected={formik.values["externalOccupational"] === false}
                >
                  No
                </CustomButton>
              </CustomButtonContainer>
            </Box>
            <Divider />
            <FormikField
              label="Who is the External Occupational Health service provider?"
              name="externalOccupationalProvider"
              placeholder="Type Here"
              formik={formik}
              style={{ marginLeft: "-100px" }}
            />
            <Divider />
            <Box className="form-row">
              <Box className="label">Short Term Disability Coverage?</Box>
              <CustomButtonContainer className="form-row-left-field">
                <CustomButton
                  onClick={() => handleButtonClick("STDCoverage", true)}
                  selected={formik.values["STDCoverage"] === true}
                >
                  Yes
                </CustomButton>
                <CustomButton
                  onClick={() => handleButtonClick("STDCoverage", false)}
                  selected={formik.values["STDCoverage"] === false}
                >
                  No
                </CustomButton>
              </CustomButtonContainer>
            </Box>
            <Divider />
            <FormikField
              label="Name of STD Insurer"
              name="NameSTDInsurer"
              placeholder="Type Here"
              formik={formik}
            />
            <Divider />
            <Box className="form-row">
              <Box className="label">Workers Compensation Coverage?</Box>
              <CustomButtonContainer className="form-row-left-field">
                <CustomButton
                  onClick={() =>
                    handleButtonClick("WorkerCompensationCoverage", true)
                  }
                  selected={
                    formik.values["WorkerCompensationCoverage"] === true
                  }
                >
                  Yes
                </CustomButton>
                <CustomButton
                  onClick={() =>
                    handleButtonClick("WorkerCompensationCoverage", false)
                  }
                  selected={
                    formik.values["WorkerCompensationCoverage"] === false
                  }
                >
                  No
                </CustomButton>
              </CustomButtonContainer>
            </Box>
            <Divider />
            <FormikField
              label="Name of LTD Insurer"
              name="NameLTDInsurer"
              placeholder="Type Here"
              formik={formik}
            />
            <Divider />
            <Box className="form-row">
              <Box className="label">Employee/Family Assistance Program?</Box>
              <CustomButtonContainer className="form-row-left-field">
                <CustomButton
                  onClick={() => handleButtonClick("EFAP", true)}
                  selected={formik.values["EFAP"] === true}
                >
                  Yes
                </CustomButton>
                <CustomButton
                  onClick={() => handleButtonClick("EFAP", false)}
                  selected={formik.values["EFAP"] === false}
                >
                  No
                </CustomButton>
              </CustomButtonContainer>
            </Box>
            <Divider />
            <FormikField
              label="Name of EFAP Provider"
              name="NameEFAP"
              placeholder="Type Here"
              formik={formik}
            />
            <Divider />

            <FormikField
              label="Is there any other information that would be helpful?"
              name="otherHelpfulInformation"
              placeholder="Type Here"
              formik={formik}
              style={{ marginLeft: "-68px" }}
            />
            <Divider />
          </CompanyForm>
        </CompanyContext>
        {/* Footer Section */}
        <Footer
          onApplyChanges={formik.submitForm}
          onSave={formik.submitForm}
          onCancel={() => formik.resetForm()}
          pageNumber={5} // Replace with dynamic page number
          totalPages={5} // Replace with dynamic total pages
          navigateBackTo={"/company-workplace"}
          navigateForwardTo={""}
          navigateToFirst={"/company-setup"}
        />
      </CompanyContainer>
    </ContentWrapper>
  );
};

export default CompanyWorkplaceSecond;
