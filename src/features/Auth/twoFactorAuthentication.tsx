import React, { useRef, useState } from "react";
import { Box, Typography, TextField } from "@mui/material";
import AuthLayout from "../../components/AuthLayout";
import styled from "styled-components";
import Button from "../../components/Button";

const CodeInputWrapper = styled(Box)`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 32px;
`;

const StyledTextField = styled(TextField)`
  & .MuiInputBase-input {
    text-align: center;
    font-size: 2rem;
    width: 48px;
    height: 56px;
    padding: 0;
    border: 1px solid #fff;
    border-radius: 8px;
    color: #fff;
  }
  & .MuiOutlinedInput-root {
    border-radius: 8px;
    &:hover fieldset {
      border-color: #fff;
    }
    &.Mui-focused fieldset {
      border-color: #fff;
    }
  }
`;

const ResendButton = styled.button`
  background: none;
  border: none;
  color: #fff;
  text-decoration: underline;
  font-size: 1rem;
  cursor: pointer;
  padding: 0;
  margin-top: 16px;
  margin-bottom: 16px;
  text-align: left;
`;

const initialCode = ["", "", "", "", "", ""];

const TwoFactorAuthentication: React.FC = () => {
  const [code, setCode] = useState<string[]>(initialCode);
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange =
    (idx: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value.replace(/\D/g, "");
      if (!val) {
        setCode((prev) => {
          const updated = [...prev];
          updated[idx] = "";
          return updated;
        });
        return;
      }
      if (val.length === 1) {
        setCode((prev) => {
          const updated = [...prev];
          updated[idx] = val;
          return updated;
        });
        if (idx < 5) {
          inputRefs.current[idx + 1]?.focus();
        }
      } else if (val.length > 1) {
        // Handle paste
        const chars = val.split("").slice(0, 6 - idx);
        setCode((prev) => {
          const updated = [...prev];
          chars.forEach((char, i) => {
            updated[idx + i] = char;
          });
          return updated;
        });
        const nextIdx = Math.min(idx + chars.length, 5);
        inputRefs.current[nextIdx]?.focus();
      }
    };

  const handleKeyDown =
    (idx: number) => (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !code[idx] && idx > 0) {
        setCode((prev) => {
          const updated = [...prev];
          updated[idx - 1] = "";
          return updated;
        });
        inputRefs.current[idx - 1]?.focus();
      }
    };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData
      .getData("Text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (pasted.length === 6) {
      setCode(pasted.split(""));
      inputRefs.current[5]?.focus();
      e.preventDefault();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (code.join("").length !== 6) {
      setError("Please enter the 6-digit code.");
      return;
    }
    setIsVerifying(true);
    // TODO: Call verify API
    setTimeout(() => {
      setIsVerifying(false);
      // Simulate error for demo
      setError("Invalid code. Please try again.");
    }, 1200);
  };

  const handleResend = () => {
    // TODO: Call resend code API
    setError("");
  };

  return (
    <AuthLayout
      heading="Two-factor authentication"
      subheading="Enter the six digit code that has been sent to you via email."
    >
      <form onSubmit={handleVerify} autoComplete="off">
        <CodeInputWrapper>
          {code.map((digit, idx) => (
            <StyledTextField
              key={idx}
              inputProps={{
                maxLength: 1,
                inputMode: "numeric",
                pattern: "[0-9]*",
                "aria-label": `Digit ${idx + 1}`,
                style: { fontWeight: 700 },
              }}
              value={digit}
              onChange={handleChange(idx)}
              onKeyDown={handleKeyDown(idx)}
              onPaste={handlePaste}
              inputRef={(el) => (inputRefs.current[idx] = el)}
              variant="outlined"
              error={!!error}
              tabIndex={0}
            />
          ))}
        </CodeInputWrapper>
        {error && (
          <Typography color="error" align="center" mb={2}>
            {error}
          </Typography>
        )}
        <Box height={220} />
        <Button
          type="submit"
          variant="contained"
          color="secondary"
          fullWidth
          disabled={isVerifying}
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
          aria-label="Verify code"
        >
          Verify
        </Button>
        <Box display="flex" justifyContent="center">
          <ResendButton
            type="button"
            onClick={handleResend}
            aria-label="Resend code"
          >
            Resend Code
          </ResendButton>
        </Box>
      </form>
    </AuthLayout>
  );
};

export default TwoFactorAuthentication;
