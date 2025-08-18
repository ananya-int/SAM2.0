/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Box, Tooltip } from "@mui/material";
import { FC } from "react";
import { CustomDropdown } from "./styles";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

interface DropdownButtonProps {
  label: string;
  name: string;
  formik: any;
  options: { value: string; label: string }[];
  placeholder?: string;
  isRequired?: boolean;
  labelText?: string;
  id?: string;
}

export const DropdownButton: FC<DropdownButtonProps> = ({
  label,
  name,
  formik,
  options,
  placeholder,
  isRequired = false,
  labelText,
  id,
}) => (
  <Box className="form-row">
    <Box className="label">
      <label htmlFor={id}>{label}</label>

      {isRequired && <span style={{ color: "red" }}>*</span>}
      {labelText}
    </Box>
    <Box className="form-row-left-field" style={{ position: "relative" }}>
      <CustomDropdown
        id={id}
        name={name}
        value={
          formik.values[name] as string | number | readonly string[] | undefined
        }
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        hasError={Boolean(formik.touched[name] && formik.errors[name])}
      >
        <option value="">{placeholder || "Type Here"}</option>{" "}
        {/* Placeholder option */}
        {/* Map through the dynamic options */}
        {options &&
          options.map(
            (option: { value: string; label: string }, index: number) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ),
          )}
      </CustomDropdown>
      {formik.touched[name] && formik.errors[name] && (
        <Tooltip title={formik.errors[name]} arrow>
          <WarningAmberIcon
            color="warning"
            style={{ position: "absolute", top: "9px", right: "20px" }}
          />
        </Tooltip>
      )}
    </Box>
  </Box>
);
