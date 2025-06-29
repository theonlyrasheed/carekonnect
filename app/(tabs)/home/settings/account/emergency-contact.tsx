import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import EmergencyContactForm from "@/components/forms/settings/EmergencyContactForm";
import SettingsFormWrapper from "@/components/atoms/FormWrapper";
import Spacer from "@/components/global/Spacer";

const EmergencyContactScreen = () => {
  return (
    <CustomSafeArea removeTopSpacing>
      <SettingsFormWrapper>
        <Spacer space={50} />
        <EmergencyContactForm />
      </SettingsFormWrapper>
    </CustomSafeArea>
  );
};

export default EmergencyContactScreen;
