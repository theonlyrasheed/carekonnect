import { View, Text } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SuccessScreen from "@/components/global/SuccessScreen";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";

const CancelledAppointmentScreen = () => {
  return (
    <CustomSafeArea>
      <SuccessScreen
        successMesssageHeading="Account Created Successfully"
        successMesssageBody="Your account has been created successfully. You may now proceed to sign in."
        buttonText="Go Home"
        nextFunc={() => router.replace(ApplicationRoutes.TABS.HOME)}
      />
    </CustomSafeArea>
  );
};

export default CancelledAppointmentScreen;
