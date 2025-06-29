import { View, Text } from "react-native";
import React from "react";
import SuccessScreen from "@/components/global/SuccessScreen";
import { Href, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import CustomSafeArea from "@/components/CustomSafeArea";

const TwoFactorSetSuccessfulScreen = () => {
  return (
    <CustomSafeArea>
      <SuccessScreen
        successMesssageHeading="2FA Authentication Successful"
        successMesssageBody="Your two-factor authentication been verified successfully."
        buttonText="Continue"
        nextFunc={() =>
          router.replace(ApplicationRoutes.SETTINGS.MANAGE_SETTINGS)
        }
      />
    </CustomSafeArea>
  );
};

export default TwoFactorSetSuccessfulScreen;
