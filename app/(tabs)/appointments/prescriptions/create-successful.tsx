import { View, Text, Alert } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SuccessScreen from "@/components/global/SuccessScreen";
import { router } from "expo-router";
import { APP_ROUTES } from "@/config/routes";

const CreateSuccessfulScreen = () => {
  return (
    <CustomSafeArea removeTopSpacing>
      <SuccessScreen
        successMesssageHeading="Prescription Created Successfully"
        successMesssageBody="Your prescription has been created and sent successfully. A notification will be sent to your patient."
        buttonText="Go Home"
        secondbuttonText="Download Prescription"
        secondButtonFunc={() => {
          Alert.alert("Download functionality coming soon.");
        }}
        nextFunc={() => {
          router.push(APP_ROUTES.HOME.INDEX);
        }}
      />
    </CustomSafeArea>
  );
};

export default CreateSuccessfulScreen;
