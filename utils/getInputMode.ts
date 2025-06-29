import { InputModeOptions } from "react-native";

export const getInputMode = (type: string | undefined): InputModeOptions => {
  switch (type) {
    case "email":
      return "email";
    case "phone":
    case "phoneNumber":
      return "tel";
  }
  return "text";
};
