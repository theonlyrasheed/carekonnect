import React from "react";
import ChangePasswordForm from "@/components/forms/settings/ChangePasswordForm";
import CustomSafeArea from "@/components/CustomSafeArea";
import SettingsFormWrapper from "@/components/atoms/FormWrapper";

const ChangePasswordScreen = () => {
  return (
    <CustomSafeArea>
      <SettingsFormWrapper>
        <ChangePasswordForm />
      </SettingsFormWrapper>
    </CustomSafeArea>
  );
};

export default ChangePasswordScreen;
