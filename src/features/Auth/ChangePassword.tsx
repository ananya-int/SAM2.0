import React from "react";
import { Box, Typography } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FormikField } from "../../components/InputText";
import { BUTTON, VALIDATION_TEXT } from "../../locales/en";
import AuthLayout from "../../components/AuthLayout";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import { MdOutlineError } from "react-icons/md";

const validationSchema = Yup.object({
  VerificationCode: Yup.string().required(VALIDATION_TEXT.required),
  newPassword: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/\d/, "Password must contain at least one number")
    .matches(
      /^[a-zA-Z0-9!@#$%^&*(),.?":{}|<>]*$/,
      "Password contains invalid characters",
    )
    .required(VALIDATION_TEXT.required),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword")], "Passwords must match")
    .required(VALIDATION_TEXT.required),
});

const initialValues = {
  VerificationCode: "",
  newPassword: "",
  confirmPassword: "",
};

const ChangePassword = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      // TODO: Implement forgot password API call
      console.log("Forgot password form submitted with values:", values);
      navigate("/login");
    },
  });

  return (
    <AuthLayout
      heading="Change Password Verification"
      subheading="An email with the verification code has been sent to you"
    >
      <form onSubmit={formik.handleSubmit} autoComplete="off">
        {formik.touched.newPassword && formik.errors.newPassword && (
          <Box
            sx={{
              mt: 1,
              mb: 2,
              p: 2,
              borderRadius: 4,
              backgroundColor: "red.error",
            }}
          >
            <Typography
              variant="body2"
              color="error.main"
              fontWeight={600}
              gutterBottom
            >
              <MdOutlineError /> Password requirements:
            </Typography>
            <Box sx={{ pl: 2 }}>
              <Typography
                variant="caption"
                color={
                  formik.values.newPassword.length >= 8
                    ? "success.main"
                    : "error.main"
                }
                display="block"
                gutterBottom
              >
                • Use at least 8 characters
              </Typography>
              <Typography
                variant="caption"
                color={
                  /(?=.*[a-z])(?=.*[A-Z])/.test(formik.values.newPassword)
                    ? "success.main"
                    : "error.main"
                }
                display="block"
                gutterBottom
              >
                • Use upper and lower case characters
              </Typography>
              <Typography
                variant="caption"
                color={
                  /\d/.test(formik.values.newPassword)
                    ? "success.main"
                    : "error.main"
                }
                display="block"
                gutterBottom
              >
                • Use 1 or more numbers
              </Typography>
              <Typography
                variant="caption"
                color={"error.main"}
                display="block"
                gutterBottom
              >
                • Optionally use special characters
              </Typography>
            </Box>
          </Box>
        )}
        <FormikField
          label="Verification Code"
          name="VerificationCode"
          placeholder="123456"
          formik={formik}
          isRequired
          labelStyle={{ color: "#fff" }}
          className="width-100"
          type="text"
        />
        <FormikField
          label="New Password"
          name="newPassword"
          formik={formik}
          isRequired
          labelStyle={{ color: "#fff" }}
          className="width-100"
          type="text"
        />
        <FormikField
          label="Confirm Password"
          name="confirmPassword"
          formik={formik}
          isRequired
          labelStyle={{ color: "#fff" }}
          className="width-100"
          type="text"
        />
        <Box height={100} />
        <Button
          type="submit"
          variant="contained"
          color="secondary"
          disabled={formik.isSubmitting}
        >
          {BUTTON.confirm}
        </Button>
      </form>
    </AuthLayout>
  );
};

export default ChangePassword;
