import React, { useEffect, useState } from "react";
import SuccessScreen from "@/components/global/SuccessScreen";
import { router, useLocalSearchParams } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import CustomSafeArea from "@/components/CustomSafeArea";

const PaymentSuccessfulScreen = () => {
  // the paymentType must be passed in the params
  const { paymentType } = useLocalSearchParams();

  const [screenProps, setScreenProps] = useState({
    successMesssageBody: "",
    successMesssageHeading: "",
    buttonText: "",
    nextFunc: () => {},
    secondButtonText: "",
    secondButtonFunc: () => {},
  });

  const handlePaymentSuccess = () => {
    switch (paymentType) {
      case "lab_test":
        setScreenProps({
          successMesssageHeading: "Payment Successful!",
          successMesssageBody:
            "Your request has been submitted. A notification will be sent to you once an update is made.",
          buttonText: "Go Home",
          nextFunc: () => router.replace(ApplicationRoutes.TABS.HOME),
          secondButtonText: "",
          secondButtonFunc: () => {},
        });
        break;
      case "appointment":
        setScreenProps({
          successMesssageHeading: "Payment Successful!",
          successMesssageBody:
            "Your request has been submitted and forwarded to the expert. A notification will be sent to you once an update is made.",
          buttonText: "See your appointments",
          nextFunc: () =>
            router.replace(ApplicationRoutes.TABS.APPOINTMENTS.INDEX),
          secondButtonText: "Go to home",
          secondButtonFunc: () => router.replace(ApplicationRoutes.TABS.HOME),
        });
        break;
      default:
        // Handle unknown payment types or provide default values
        setScreenProps({
          successMesssageHeading: "Payment Successful!",
          successMesssageBody: "Your payment was processed successfully.",
          buttonText: "Go Home",
          nextFunc: () => router.replace(ApplicationRoutes.TABS.HOME),
          secondButtonText: "",
          secondButtonFunc: () => {},
        });
    }
  };

  useEffect(() => {
    handlePaymentSuccess();
  }, [paymentType]);

  return (
    <CustomSafeArea>
      <SuccessScreen
        successMesssageHeading={screenProps.successMesssageHeading}
        successMesssageBody={screenProps.successMesssageBody}
        buttonText={screenProps.buttonText}
        nextFunc={screenProps.nextFunc}
        secondbuttonText={screenProps.secondButtonText}
        secondButtonFunc={screenProps.secondButtonFunc}
      />
    </CustomSafeArea>
  );
};

export default PaymentSuccessfulScreen;
