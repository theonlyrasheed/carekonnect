import React from "react";
import HMOProviderForm from "@/components/forms/settings/HMOProviderForm";
import CustomSafeArea from "@/components/CustomSafeArea";
import SettingsFormWrapper from "@/components/atoms/FormWrapper";

const HMOProviderScreen = () => {
  return (
    <CustomSafeArea>
      <SettingsFormWrapper>
        <HMOProviderForm />
      </SettingsFormWrapper>
    </CustomSafeArea>
  );
};

export default HMOProviderScreen;
