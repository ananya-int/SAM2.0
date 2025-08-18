import React from "react";
import { Box, Button } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FormikField } from "../../components/InputText";
import { BUTTON, VALIDATION_TEXT } from "../../locales/en";
import AuthLayout from "../../components/AuthLayout";
import { useNavigate } from "react-router-dom";

const validationSchema = Yup.object({
  email: Yup.string()
    .email(VALIDATION_TEXT.email)
    .required(VALIDATION_TEXT.required),
});

const initialValues = {
  email: "",
};

const ForgotPassword = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      // TODO: Implement forgot password API call
      console.log("Forgot password form submitted with values:", values);
      navigate("/password-reset-requested");
    },
  });

  return (
    <AuthLayout
      heading="Forgot Password"
      subheading="Please enter the email you signed up with, and you will receive a link to reset your password."
    >
      <form onSubmit={formik.handleSubmit} autoComplete="off">
        <FormikField
          label="Email Address"
          name="email"
          placeholder="abc@gmail.com"
          formik={formik}
          isRequired
          labelStyle={{ color: "#fff" }}
          className="width-100"
          type="email"
        />
        <Box height={290} />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={formik.isSubmitting}
          sx={{
            py: 1,
            fontWeight: 700,
            fontSize: 16,
            borderRadius: 8,
            background: "#fff",
            color: "#14293E",
            boxShadow: "none",
            textTransform: "none",
            "&:hover": { background: "#e3f0ff" },
          }}
          aria-label="Reset Password"
        >
          {BUTTON.resetPassword}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
