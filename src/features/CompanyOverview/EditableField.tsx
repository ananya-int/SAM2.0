import React from "react";
import { TextField } from "@mui/material";
import { GenericFormField } from "./styles";
import PropTypes from "prop-types";

interface EditableFieldProps {
  label: string; // The label for the field
  value: string; // The value of the field
  isEditing: boolean; // Whether the field is in editing mode
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void; // Change handler for the field
  customClass?: string;
}
const EditableField: React.FC<EditableFieldProps> = ({
  label,
  value,
  isEditing,
  onChange,
  customClass,
}) => (
  <GenericFormField className={`section ${customClass}`}>
    <div className="label">{label}</div>
    <div className="value">
      {isEditing ? (
        <TextField
          defaultValue={value}
          variant="outlined"
          size="small"
          onChange={onChange}
        />
      ) : (
        value
      )}
    </div>
    {/* <BorderLine/> */}
  </GenericFormField>
);
EditableField.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  isEditing: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default EditableField;
