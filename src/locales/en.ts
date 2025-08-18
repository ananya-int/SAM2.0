// Common validation and error/success messages
export const VALIDATION_TEXT = {
  required: "This field is required",
  email: "Please enter a valid email",
  phone: "Please enter a valid phone number",
  minLength: (min: number) => `Minimum length is ${min} characters`,
  maxLength: (max: number) => `Maximum length is ${max} characters`,
  invalidDate: "Please enter a valid date",
  invalidTime: "Please enter a valid time",
  invalidNumber: "Please enter a valid numeric value",
  invalidUrl: "Please enter a valid URL",
  invalidPostalCode: "Please enter a valid postal code",
  invalidCreditCard: "Please enter a valid credit card number",
  invalidCvv: "Please enter a valid CVV",
  invalidExpiryDate: "Please enter a valid expiry date",
  invalidFild: "Please enter a valid field",
  invalidName: "Please enter a valid name",
  invalidInput: "Invalid input format. Please check and try again.",
  invalidAlfanumeric: "Please enter valid alphanumeric character",
  invalidAlfaCharacter: "Please enter valid alphabetic character",
};

export const STATUS_MESSAGE = {
  tryAgain: "Please try again",
  fetchSuccess: "Data fetched successfully",
  fetchError: "Failed to fetch data",
  saveSuccess: "Data saved successfully",
  saveError: "Failed to save data",
};

export const SUCCESS_MESSAGE = {
  operationSuccess: "Operation completed successfully",
  dataSaved: "Data has been saved successfully",
  changesApplied: "Changes have been applied successfully",
  actionCompleted: "Action completed successfully",
};

export const ERROR_MESSAGE = {
  operationFailed: "Operation failed",
  dataNotFound: "Data not found",
  unauthorizedAccess: "Unauthorized access",
  serverError: "Server error occurred",
  networkError: "Network error occurred",
  validationError: "Validation error occurred",
  unknownError: "An unknown error occurred",
};

export const BUTTON = {
  signup: "Sign Up",
  next: "Next",
  submit: "Submit",
  cancel: "Cancel",
  back: "Back",
  save: "Save",
  edit: "Edit",
  delete: "Delete",
  confirm: "Confirm",
  reset: "Reset",
  close: "Close",
  login: "Login",
  BacktoLogin: "Back to Login",
  resetPassword: "Reset Password",
};
