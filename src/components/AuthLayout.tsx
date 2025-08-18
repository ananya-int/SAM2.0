import React from "react";
import { Box, Typography } from "@mui/material";
import styled from "styled-components";
import sam from "../assets/sam.svg";
import MobileScreensSignup from "../assets/MobileScreensSignup.svg";
import SignupBG from "../assets/SignupBG.svg";

const AuthRoot = styled(Box)`
  min-height: 100vh;
  display: flex;
  background:
    url(${SignupBG}) center/cover no-repeat,
    linear-gradient(135deg, #e3f0ff 0%, #f4fafd 100%);
  position: relative;
`;

const AuthLeft = styled(Box)`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-left: 32px;
  padding-right: 32px;
  background-color: #14293e;
  min-width: 0;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: 0;
  border-bottom-right-radius: 50px;
`;

const AuthLogoBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 24px;
`;

const AuthLogoImg = styled.img`
  width: 70px;
  margin-bottom: 12px;
`;

const AuthFormBox = styled(Box)`
  width: 100%;
  max-width: 400px;
`;

const AuthFooter = styled(Box)`
  margin-top: 24px;
  text-align: center;
`;

const AuthRight = styled(Box)`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AuthIllustration = styled.img`
  max-width: 700px;
  width: 100%;
`;

interface AuthLayoutProps {
  heading: string;
  subheading?: string;
  children: React.ReactNode;
  illustration?: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({
  heading,
  subheading,
  children,
  illustration,
}) => {
  return (
    <AuthRoot>
      <AuthLeft>
        <AuthFormBox>
          <AuthLogoBox>
            <AuthLogoImg
              src={sam}
              alt="SAM Logo"
              style={{
                border: "3px solid #A5CB32",
                borderRadius: "50%",
                boxSizing: "border-box",
              }}
            />
            <Typography variant="subtitle2" color="#fff" fontSize={8}>
              By Santé Circle Health
            </Typography>
            <Typography
              variant="caption"
              color="#fff"
              gutterBottom
              fontSize={8}
            >
              www.santecirclehealth.com
            </Typography>
          </AuthLogoBox>
          <Typography
            variant="h5"
            fontWeight={700}
            color="#fff"
            align="center"
            gutterBottom
          >
            {heading}
          </Typography>
          {subheading && (
            <Typography
              variant="subtitle2"
              color="#fff"
              align="center"
              gutterBottom
            >
              {subheading}
            </Typography>
          )}
          <Box mt={3}>{children}</Box>
        </AuthFormBox>
        <AuthFooter>
          <Typography variant="body2" color="#fff" mb={2}>
            We are happy to help. Please email us at <br />
            <a
              href="mailto:help@hellosam.com"
              style={{ color: "#fff", textDecoration: "underline" }}
            >
              help@hellosam.com
            </a>
          </Typography>
        </AuthFooter>
      </AuthLeft>
      <AuthRight>
        {illustration || (
          <AuthIllustration
            src={MobileScreensSignup}
            alt="Mobile Screens Signup"
          />
        )}
      </AuthRight>
    </AuthRoot>
  );
};

export default AuthLayout;
