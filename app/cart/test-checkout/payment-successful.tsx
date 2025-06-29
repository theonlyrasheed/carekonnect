import { View, Text } from "react-native";
import React from "react";
import SuccessScreen from "@/components/global/SuccessScreen";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import CustomSafeArea from "@/components/CustomSafeArea";

const PaymentSuccessfulScreen = () => {
  return (
    <CustomSafeArea>
      <SuccessScreen
        successMesssageHeading="Payment Successful!"
        successMesssageBody="Your request has been submitted and forwarded to the
expert. A notification will be sent to you once an
update is made."
        buttonText="See your appointments"
        nextFunc={() =>
          router.replace(ApplicationRoutes.HOSPITALS.LAB.HISTORY)
        }
        secondbuttonText="Go to home"
        secondButtonFunc={() => router.replace(ApplicationRoutes.TABS.HOME)}
      />
    </CustomSafeArea>
  );
};

export default PaymentSuccessfulScreen;
