import { View, Text } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import PaymentMethodsNew from "@/components/templates/Payment/PaymentMethods";
import { useLocalSearchParams } from "expo-router";
import { IPaymentType } from "@/interfaces/payment";

const PaymentMethodsScreen = () => {
  const { id: appointmentId } = useLocalSearchParams();

  const paymentConfig = {
    type: "appointment" as IPaymentType,
    entityId: appointmentId as string,
  };
  
  return (
    <CustomSafeArea removeTopSpacing>
      <PaymentMethodsNew paymentConfig={paymentConfig} />
    </CustomSafeArea>
  );
};

export default PaymentMethodsScreen;
