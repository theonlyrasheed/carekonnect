import { StyleSheet } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import PaymentMethodsNew from "@/components/templates/Payment/PaymentMethods";
import { useLocalSearchParams } from "expo-router";
import { IPaymentType } from "@/interfaces/payment";

const LabTestsPaymentMethod = () => {
  const { testId } = useLocalSearchParams();

  const paymentConfig = {
    type: "laboratory_test" as IPaymentType,
    entityId: testId as string,
  };
  return (
    <CustomSafeArea>
      <PaymentMethodsNew paymentConfig={paymentConfig} />
    </CustomSafeArea>
  );
};
export default LabTestsPaymentMethod;

const styles = StyleSheet.create({});
