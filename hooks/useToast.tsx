import CustomToast from "@/components/atoms/CustomToast";
import React from "react";
import Toast, { ToastConfig } from "react-native-toast-message";

const useToast = () => {
  const toastConfig: ToastConfig = {
    success: ({ text1, text2 }) => (
      <CustomToast text1={text1 as string} text2={text2} variant="success" />
    ),
    error: ({ text1, text2 }) => (
      <CustomToast text1={text1 as string} text2={text2} variant="error" />
    ),
  };

  const showSuccessToast = (text1: string, text2?: string) => {
    Toast.show({ type: "success", text1, text2 });
  };

  const showErrorToast = (text1: string, text2?: string) => {
    Toast.show({ type: "error", text1, text2 });
  };

  const showToast = (
    type: "success" | "error",
    text1: string,
    text2?: string
  ) => {
    Toast.show({ type, text1, text2 });
  };

  return { toastConfig, showSuccessToast, showErrorToast, showToast };
};

export default useToast;
