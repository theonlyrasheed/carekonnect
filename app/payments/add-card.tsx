import { View, Text } from "react-native";
import React from "react";
import CardDetailsForm from "@/components/forms/payment/CardDetailsForm";
import FormWrapper from "@/components/atoms/FormWrapper";
import CustomSafeArea from "@/components/CustomSafeArea";

const AddCardScreen = () => {
  return (
    <CustomSafeArea>
      <FormWrapper>
        <CardDetailsForm />
      </FormWrapper>
    </CustomSafeArea>
  );
};

export default AddCardScreen;
