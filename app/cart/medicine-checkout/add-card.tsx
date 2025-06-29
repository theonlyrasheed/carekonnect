import { View, Text } from "react-native";
import React from "react";
import CardDetailsForm from "@/components/forms/payment/CardDetailsForm";
import FormWrapper from "@/components/atoms/FormWrapper";
import CustomSafeArea from "@/components/CustomSafeArea";
import ApplicationRoutes from "@/config/routes";
import { RelativePathString } from "expo-router";

const AddCardScreen = () => {
  return (
    <CustomSafeArea>
      <FormWrapper>
        <CardDetailsForm nextUrl={ApplicationRoutes.CART.CHECKOUT.MEDICINE.CONFIRM_PAYMENT_LOADING as RelativePathString}/>
      </FormWrapper>
    </CustomSafeArea>
  );
};

export default AddCardScreen;
