import React from "react";
import { Box, Typography } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FormikField } from "../../components/InputText";
import { useNavigate } from "react-router-dom";
import { BUTTON, VALIDATION_TEXT } from "../../locales/en";
import AuthLayout from "../../components/AuthLayout";
import MobileScreensSignup from "../../assets/MobileScreensSignup.svg";
import SignupBG from "../../assets/SignupBG.svg";
import samLogo from "../../assets/sam-logo.svg";
import Button from "../../components/Button";
import { MdOutlineError } from "react-icons/md";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required(VALIDATION_TEXT.required),
  phone: Yup.string()
    .matches(/^\+?[1-9]\d{1,10}$/, "Phone number is not valid")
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
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required(VALIDATION_TEXT.required),
});

const ActivationValidationSchema = Yup.object({
  activeKey: Yup.string().required("Active key is required"),
});

const initialValues = {
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

const initialActivationValues = {
  activeKey: "",
};

const Signup = () => {
  const [formStep, setFormStep] = React.useState(0);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted with values:", values);
      // TODO: Implement signup API call
      setFormStep(2); // Move to next step after successful submission
    },
  });

  const activationFormik = useFormik({
    initialValues: initialActivationValues,
    validationSchema: ActivationValidationSchema,
    onSubmit: (values) => {
      console.log("Activation key submitted with values:", values);
      // TODO: Implement activ key API call
      navigate("/home");
    },
  });

  if (formStep === 0) {
    // Landing screen (step 1)
    return (
      <Box
        minHeight="100vh"
        display="flex"
        bgcolor="trasparent"
        sx={{
          background: `url(${SignupBG}) center/cover no-repeat, linear-gradient(135deg, #e3f0ff 0%, #f4fafd 100%)`,
          position: "relative",
        }}
      >
        {/* Left: Branding & CTA */}
        <Box
          flex={1}
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          px={4}
        >
          <Box display="flex" flexDirection="column" alignItems="center" mb={6}>
            <img
              src={samLogo}
              alt="SAM Logo"
              style={{ width: 90, marginBottom: 16 }}
            />
            <Typography variant="subtitle2" color="#14293E">
              By Santé Circle Health
            </Typography>
            <Typography variant="caption" color="#14293E" gutterBottom>
              www.santecirclehealth.com
            </Typography>
          </Box>
          <Typography
            variant="h5"
            fontWeight={700}
            color="#14293E"
            align="center"
            gutterBottom
            mb={6}
          >
            Maximizing Abilities Through
            <br />
            Disability Management
          </Typography>
          <Typography
            variant="subtitle1"
            color="#14293E"
            align="center"
            gutterBottom
            mb={6}
            sx={{
              span: { fontWeight: 700, fontSize: "1.2rem" },
            }}
          >
            <span>S</span>elf-start <span>A</span>ssessment <span>M</span>
            anagement
          </Typography>
          <Box width="100%" maxWidth={350} mt={4}>
            <Button variant="contained" onClick={() => setFormStep(1)}>
              {BUTTON.signup}
            </Button>
          </Box>
          <Box mt={2} textAlign="center" mb={6}>
            <Typography variant="body2" color="#14293E">
              Already have an account?{" "}
              <a
                href="/login"
                style={{
                  color: "#14293E",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Login
              </a>
            </Typography>
          </Box>
          <Box mt={3} textAlign="center">
            <Typography variant="body2" color="#14293E">
              We are happy to help. Please email us at
              <br />
              <a
                href="mailto:help@hellosam.com"
                style={{ color: "#14293E", textDecoration: "underline" }}
              >
                help@hellosam.com
              </a>
            </Typography>
          </Box>
        </Box>
        {/* Right: App Screenshots/Illustrations */}
        <Box
          flex={1}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          {/* MobileScreensSignup Illustration */}
          <Box>
            <img
              src={MobileScreensSignup}
              alt="Mobile Screens Signup"
              style={{ maxWidth: 700, width: "100%" }}
            />
          </Box>
        </Box>
      </Box>
    );
  }

  // Sign up form screen (step 2)
  return (
    <>
      {formStep === 1 ? (
        <AuthLayout heading="Sign Up" subheading="Please create an account.">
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
            />
            <Box height={10} />
            <FormikField
              label="Phone Number"
              name="phone"
              placeholder="+1 xxxx xxx xxx"
              formik={formik}
              isRequired
              labelStyle={{ color: "#fff" }}
              className="width-100"
              type="tel"
            />
            <Box height={10} />
            <FormikField
              label="Password"
              name="password"
              type={"text"}
              formik={formik}
              isRequired
              labelStyle={{ color: "#fff" }}
              className="width-100"
            />
            <Box height={10} />
            <FormikField
              label="Confirm Password"
              name="confirmPassword"
              type={"text"}
              formik={formik}
              isRequired
              labelStyle={{ color: "#fff" }}
              className="width-100"
            />
            <Box height={32} />
            <Button
              variant="contained"
              color="secondary"
              disabled={formik.isSubmitting}
              type="submit"
            >
              {BUTTON.signup}
            </Button>
            <Box mt={2} textAlign="center">
              <Typography variant="body2" color="#fff">
                Already have an account?{" "}
                <a
                  href="/login"
                  style={{
                    color: "#fff",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  {BUTTON.login}
                </a>
              </Typography>
            </Box>
          </form>
        </AuthLayout>
      ) : (
        <AuthLayout
          heading="Sign Up to SAM"
          subheading="Your activation key has been sent to your email."
        >
          {activationFormik.touched.activeKey &&
            activationFormik.errors.activeKey && (
              <Box
                sx={{
                  mt: 1,
                  mb: 2,
                  p: 2,
                  borderRadius: 4,
                  backgroundColor: "red.error",
                }}
              >
                <Typography variant="body2" color="error.main" gutterBottom>
                  <MdOutlineError /> Activation Key is required.
                </Typography>
              </Box>
            )}
          <form onSubmit={activationFormik.handleSubmit} autoComplete="off">
            <FormikField
              label="Activation Key"
              name="activeKey"
              placeholder="XXXXXX"
              formik={activationFormik}
              isRequired
              labelStyle={{ color: "#fff" }}
              className="width-100"
            />
            <Box height={250} />
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              disabled={activationFormik.isSubmitting}
            >
              {BUTTON.next}
            </Button>
          </form>
        </AuthLayout>
      )}
    </>
  );
};

export default Signup;
