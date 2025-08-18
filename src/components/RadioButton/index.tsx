import React from "react";
import { Box, FormControlLabel } from "@mui/material";
import { FC } from "react";
import { CustomRadioWrapper } from "./styles";
import accessibleIcon from "../../assets/accessible.png";
import { CustomRadioButton, CustomTextField } from "../InputText/styles";

interface RadioButtonProps {
  label?: string;
  name?: string;
  formik: {
    values: { [key: string]: string | number | boolean };
    handleChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
    touched?: { [key: string]: boolean };
    errors?: { [key: string]: string };
  };
  options?: { value: string; label: string }[];
  placeholder?: string;
  isRequired?: boolean;
  labelText?: string;
  id?: string;
}

export const RadioButton: FC<RadioButtonProps> = ({ formik }) => (
  <Box className="form-row">
    <Box className="label">
      Types of buildings where employees work?
      <span style={{ color: "red" }}>*</span>
    </Box>
    <CustomRadioWrapper className="form-row-left-field">
      {[
        { label: "Laboratory", value: "laboratory", id: "laboratory" },
        { label: "Office", value: "office", id: "office" },
        { label: "Plant/Warehouse", value: "plant", id: "plant" },
        { label: "Outdoors", value: "outdoors", id: "outdoors" },
      ].map((option) => (
        <Box
          key={option.value}
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          sx={{ width: "100%", mb: 1 }}
        >
          <FormControlLabel
            control={
              <CustomRadioButton
                id={option.id}
                name="companyType"
                value={option.value}
                checked={formik.values.companyType === option.value}
                onChange={formik.handleChange}
              />
            }
            label={option.label}
          />
          <FormControlLabel
            control={
              <CustomRadioButton
                id={`${option.id}_accessible`}
                name="accessibleCompanyType"
                value={`accessible_${option.value}`}
                checked={
                  formik.values.accessibleCompanyType ===
                  `accessible_${option.value}`
                }
                onChange={formik.handleChange}
                disabled={formik.values.companyType !== option.value}
              />
            }
            label={
              <Box display="flex" alignItems="center">
                <img src={accessibleIcon} alt="Accessible" />
                <span>accessible?</span>
              </Box>
            }
          />
        </Box>
      ))}
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        sx={{ width: "100%", mb: 1 }}
      >
        <FormControlLabel
          control={
            <CustomRadioButton
              id="other_accessible"
              name="companyType"
              value="other"
              checked={formik.values.companyType === "other"}
              onChange={formik.handleChange}
            />
          }
          label={
            <CustomTextField
              name="otherCompanyType"
              value={formik.values.otherCompanyType}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Other"
              variant="outlined"
              size="small"
              sx={{
                maxWidth: "150px",
              }}
            />
          }
        />
        <FormControlLabel
          control={
            <CustomRadioButton
              id="other_accessible"
              name="accessibleCompanyType"
              value="accessible_other"
              checked={
                formik.values.accessibleCompanyType === "accessible_other"
              }
              onChange={formik.handleChange}
              disabled={formik.values.companyType !== "other"}
            />
          }
          label={
            <Box display="flex" alignItems="center">
              <img src={accessibleIcon} alt="Accessible" />
              <span>accessible?</span>
            </Box>
          }
        />
      </Box>
    </CustomRadioWrapper>
  </Box>
);
