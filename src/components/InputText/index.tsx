/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Box, InputAdornment, Tooltip } from "@mui/material";
import { CustomRichTextField, CustomTextField } from "./styles";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { FC } from "react";

interface FormikFieldProps {
  label: string;
  name: string;
  placeholder?: string;
  formik: any;
  isRequired?: boolean;
  multiline?: boolean;
  rows?: number;
  style?: React.CSSProperties;
  type?: string;
  slotProps?: any;
  className?: string;
  labelStyle?: React.CSSProperties;
}

export const FormikField: FC<FormikFieldProps> = ({
  label,
  name,
  placeholder,
  formik,
  isRequired = false,
  multiline = false,
  rows = 1,
  style = {},
  type = "text",
  slotProps,
  className = "",
  labelStyle = {},
}) => {
  return (
    <Box className="form-row">
      <Box className="label" style={labelStyle}>
        {label}
        {isRequired && <span style={{ color: "red" }}>*</span>}
      </Box>
      {multiline ? (
        <CustomRichTextField
          name={name}
          placeholder={placeholder}
          value={
            typeof formik.values[name] === "boolean"
              ? formik.values[name].toString()
              : formik.values[name]
          }
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          //   error={Boolean(formik.touched[name] && formik.errors[name])}
          maxRows={rows}
          minRows={rows}
          className={className ? className : "form-row-left-field"}
        />
      ) : (
        <CustomTextField
          name={name}
          placeholder={placeholder}
          value={formik.values[name]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={Boolean(formik.touched[name] && formik.errors[name])}
          style={style}
          className={className ? className : "form-row-left-field"}
          type={type}
          slotProps={
            slotProps
              ? slotProps
              : {
                  input: {
                    endAdornment:
                      formik.touched[name] && formik.errors[name] ? (
                        <Tooltip title={formik.errors[name]} arrow>
                          <InputAdornment position="end">
                            <WarningAmberIcon color="warning" />
                          </InputAdornment>
                        </Tooltip>
                      ) : undefined,
                  },
                }
          }
        />
      )}
    </Box>
  );
};
