import React from "react";
import { ButtonAccessibility, IconInner } from "./style";
import { ReactSVG } from "react-svg";
import accessibility from "../../assets/accessibility.svg";

const AccessibilityButton = () => {
  return (
    <ButtonAccessibility aria-label="Accessibility">
      <IconInner>
        <ReactSVG
          src={accessibility}
          style={{ width: "24px", height: "32px" }}
        />
      </IconInner>
    </ButtonAccessibility>
  );
};

export default AccessibilityButton;
