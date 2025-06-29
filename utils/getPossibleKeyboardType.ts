import { KeyboardTypeOptions } from "react-native";

export const getPossibleKeyboardType = (
  type: string | undefined,
  name?: string,
): KeyboardTypeOptions => {
  // default", 'numeric', 'email-address', "ascii-capable", 'numbers-and-punctuation', 'url', 'number-pad', 'phone-pad', 'name-phone-pad', 'decimal-pad', 'twitter', 'web-search', 'visible-password
  switch (name) {
    case "sectionSumInsured":
      return "numeric";
  }
  switch (type) {
    case "email":
      return "email-address";
    case "phone":
    case "phone-number":
    case "phoneNumber":
      return "phone-pad";
  }
  return "default";
};
