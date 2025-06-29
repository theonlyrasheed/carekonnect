import { StyleSheet } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import PaymentMethodsNew from "@/components/templates/Payment/PaymentMethods";
import ApplicationRoutes from "@/config/routes";
import { RelativePathString, useLocalSearchParams } from "expo-router";
import { IPaymentType } from "@/interfaces/payment";

const LabTestsPaymentMethod = () => {
  const { id, testDetails } = useLocalSearchParams();

const payload = JSON.parse(testDetails as string || "{}");
  const paymentConfig = {
    type: "cart" as IPaymentType,
    entityId: id as string,
    payload
  };

  const navigationOptions = {
    creditCard: ApplicationRoutes.CART.CHECKOUT.TEST
      .ADD_CARD as RelativePathString,
    hmo: ApplicationRoutes.CART.CHECKOUT.TEST.HMO_PAY as RelativePathString,
  };

  return (
    <CustomSafeArea>
      <PaymentMethodsNew
        paymentConfig={paymentConfig}
        navigationOptions={navigationOptions}
      />
    </CustomSafeArea>
  );
};

export default LabTestsPaymentMethod;

const styles = StyleSheet.create({});
