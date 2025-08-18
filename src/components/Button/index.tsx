import React, { forwardRef } from "react";
import { ButtonProps as MuiButtonProps } from "@mui/material/Button";
import { CustomButton } from "./styles";

export interface ButtonProps extends Omit<MuiButtonProps, "classes"> {
  className?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, ...props }, ref) => {
    return (
      <CustomButton ref={ref} {...props}>
        {children}
      </CustomButton>
    );
  },
);

Button.displayName = "Button";

// Re-export the component as default for flexibility
export default Button;
