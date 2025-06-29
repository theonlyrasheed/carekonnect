import { ReactNode } from "react";
import Input from "./TextInput";
import SelectInput, {
  SelectInputProps,
} from "@/components/global/Inputs/SelectInput";
import AutoSelectInputField, {
  InterfaceAutoSelector,
} from "@/molecules/Input/AutoSelectInputField";
import { Text } from "@rneui/themed";

interface DynamicFieldProps {
  type: string;
  label: string;
  placeholder?: string;
  keyboardType?:
    | "default"
    | "numeric"
    | "email-address"
    | "numbers-and-punctuation"
    | "url"
    | "number-pad"
    | "phone-pad"
    | "name-phone-pad"
    | "decimal-pad"
    | "twitter"
    | "web-search"
    | "visible-password"
    | string;
  name: string;
  onChangeText: (text: string) => void;
  [key: string]: any;
  error?: string;
  icon?: ReactNode;
}

export default function DynamicField({
  type,
  ...props
}: DynamicFieldProps | InterfaceAutoSelector) {
  const render = () => {
    switch (type) {
      // case "whatever for now":
      //   return <Input {...(props as any)} />;
      // case "select":
      //   return <SelectInput {...(props as any)} />;
      default:
        return <AutoSelectInputField {...(props as any)} type={type} />;
      // return <Input type={type} {...(props as any)} />;
    }
  };

  return render();
}
