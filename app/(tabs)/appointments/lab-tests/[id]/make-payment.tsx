import React from "react";
import { Dimensions } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import PaymentMethodsNew from "@/components/templates/Payment/PaymentMethods";
import { useLocalSearchParams } from "expo-router";
import EmptyFallback from "@/components/global/EmptyFallback";
import { IPaymentType } from "@/interfaces/payment";
import { dateAndTimeStringToISODate } from "@/utils/date";

const { width } = Dimensions.get("window");

const LabTestPaymentScreen = () => {
  const { id: labTestId, testDetails } = useLocalSearchParams();

  if (!labTestId) {
    return (
      <EmptyFallback
        title="This Lab Test is currently not available."
        message="This Lab Test is currently not available."
        messageStyle={{ fontSize: 15, width: width - 100 }}
      />
    );
  }

  const render = (): React.ReactNode => {
    const parsedTestDetails = JSON.parse(testDetails as string);

    const payload = {
      amount: parsedTestDetails.amount,
      laboratoryTestId: labTestId,
      mode: parsedTestDetails?.homeAddress ? "home" : "lab",
      appointmentAt: dateAndTimeStringToISODate(
        `${parsedTestDetails?.date}, ${parsedTestDetails?.time}`
      ),
    };

    const paymentConfig = {
      type: "laboratory_test" as IPaymentType,
      entityId: labTestId as string,
      payload,
    };

    return <PaymentMethodsNew paymentConfig={paymentConfig} />;
  };

  return <CustomSafeArea removeTopSpacing>{render()}</CustomSafeArea>;
};

export default LabTestPaymentScreen;
