import { View, Text } from "react-native";
import React from "react";
import FormWrapper from "@/components/atoms/FormWrapper";
import UpdateVitalsForm from "@/components/forms/settings/UpdateVitalsForm";
import CustomSafeArea from "@/components/CustomSafeArea";
import Spacer from "@/components/global/Spacer";

const UpdateVitalsScreen = () => {
  return (
    <CustomSafeArea removeTopSpacing>
      <FormWrapper spacer={100}>
        <Spacer space={50} />
        <UpdateVitalsForm />
        <Spacer space={50} />
      </FormWrapper>
    </CustomSafeArea>
  );
};

export default UpdateVitalsScreen;
