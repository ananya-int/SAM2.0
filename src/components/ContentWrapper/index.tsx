import React from "react";
import { StyledContentWrapper } from "./styles";
import { Grid2 } from "@mui/material";

const ContentWrapper = ({
  children,
}: {
  children: React.ReactElement | React.ReactElement[] | null;
}): JSX.Element => {
  const SamComponent =
    children && Array.isArray(children) ? children[0] : children;

  return (
    <StyledContentWrapper>
      <Grid2
        container
        sx={{
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          transition: "all 0.3s ease-in-out",
          display: "flex",
        }}
      >
        {React.cloneElement(SamComponent as React.ReactElement)}
      </Grid2>
    </StyledContentWrapper>
  );
};

export default ContentWrapper;
