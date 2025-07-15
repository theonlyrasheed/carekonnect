import { View, Text } from "react-native";
import React from "react";
import { router } from "expo-router";
import SuccessScreen from "@/components/global/SuccessScreen";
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
