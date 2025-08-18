import React from "react";
import { Box, Typography } from "@mui/material";
import { BUTTON } from "../../locales/en";
import AuthLayout from "../../components/AuthLayout";
import Button from "../../components/Button";
import { useNavigate } from "react-router-dom";

const PasswordResetRequested = () => {
  const navigate = useNavigate();

  return (
    <AuthLayout
      heading="Password reset requested"
      subheading="Your password reset link will be delivered to your email address."
    >
      <Typography color="common.white" margin={"auto"} textAlign={"center"}>
        If you do not receive it, please check the email address you entered,
        and make sure it is the same email address as your sign up.
      </Typography>
      <Box height={250} />
      <Button
        type="submit"
        variant="contained"
        color="secondary"
        aria-label="Reset Password"
        onClick={() => navigate("/login")}
      >
        {BUTTON.BacktoLogin}
      </Button>
    </AuthLayout>
  );
};

export default PasswordResetRequested;
