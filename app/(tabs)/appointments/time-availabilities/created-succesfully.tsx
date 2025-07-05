import { View, Text } from "react-native";
import React from "react";
import SuccessScreen from "@/components/global/SuccessScreen";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";

const AvailabilityCreatedSuccessfullyScreen = () => {
  return (
    <SuccessScreen
      successMesssageHeading="Successful"
      successMesssageBody="Your schedule has been saved successfully."
      buttonText="Go to Calendar"
      nextFunc={() => router.replace(ApplicationRoutes.TABS.APPOINTMENTS.CALENDAR)}
    />
  );
};

export default AvailabilityCreatedSuccessfullyScreen;
