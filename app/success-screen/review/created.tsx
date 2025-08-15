import { View, Text } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SuccessScreen from "@/components/global/SuccessScreen";
import { router } from "expo-router";
import { APP_ROUTES } from "@/config/routes";

const ReviewCreatedSuccessfullyScreen = () => {
  return (
    <CustomSafeArea removeTopSpacing>
      <SuccessScreen
        successMesssageHeading="Submitted Successful!"
        successMesssageBody="Your feedback has been submitted successfully"
        buttonText="Go Home"
        nextFunc={() => {
          router.push(APP_ROUTES.HOME.INDEX);
        }}
      />
    </CustomSafeArea>
  );
};

export default ReviewCreatedSuccessfullyScreen;
