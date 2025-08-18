import React from "react";
import { Box, Typography } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FormikField } from "../../components/InputText";
import { useNavigate } from "react-router-dom";
import { BUTTON, VALIDATION_TEXT } from "../../locales/en";
import AuthLayout from "../../components/AuthLayout";
import styled from "styled-components";
import { MdOutlineError } from "react-icons/md";
import Button from "../../components/Button";

const validationSchema = Yup.object({
  email: Yup.string()
    .email(VALIDATION_TEXT.email)
    .required(VALIDATION_TEXT.required),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/\d/, "Password must contain at least one number")
    .matches(
      /^[a-zA-Z0-9!@#$%^&*(),.?":{}|<>]*$/,
      "Password contains invalid characters",
    )
    .required(VALIDATION_TEXT.required),
});

const initialValues = {
  email: "",
  password: "",
};

const ForgotPasswordLink = styled.button`
  background: none;
  border: none;
  color: #fff;
  text-decoration: underline;
  font-size: 1rem;
  cursor: pointer;
  padding: 0;
  margin-top: 8px;
  margin-bottom: 16px;
  text-align: left;
  &:hover {
    color: #b6d6f6;
  }
`;

const Login = () => {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted with values:", values);
      // TODO: Implement login API call
      navigate("/home");
    },
  });

  return (
    <AuthLayout
      heading="Welcome Back!"
      subheading="Enter your credentials to access your account."
    >
      <form onSubmit={formik.handleSubmit} autoComplete="off">
        {formik.touched.password && formik.errors.password && (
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
                  formik.values.password.length >= 8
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
                  /(?=.*[a-z])(?=.*[A-Z])/.test(formik.values.password)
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
                  /\d/.test(formik.values.password)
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
          label="Email Address"
          name="email"
          placeholder="abc@gmail.com"
          formik={formik}
          isRequired
          labelStyle={{ color: "#fff" }}
          className="width-100"
          type="email"
        />
        <Box height={10} />
        <FormikField
          label="Password"
          name="password"
          type="password"
          formik={formik}
          isRequired
          labelStyle={{ color: "#fff" }}
          className="width-100"
        />
        <Box height={10} />
        <Box display="flex" justifyContent="flex-start" mb={2}>
          <ForgotPasswordLink
            type="button"
            onClick={() => navigate("/forgot-password")}
            aria-label="Forgot my password"
          >
            Forgot my password
          </ForgotPasswordLink>
        </Box>
        <Box height={100} />
        <Button
          type="submit"
          variant="contained"
          color="secondary"
          disabled={formik.isSubmitting}
        >
          {BUTTON.login}
        </Button>
        <Box mt={2} textAlign="center">
          <Typography variant="body2" color="#fff">
            Don&apos;t have an account?{" "}
            <a
              href="/signup"
              style={{
                color: "#B6D6F6",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Sign Up
            </a>
          </Typography>
        </Box>
      </form>
    </AuthLayout>
  );
};

export default Login;
