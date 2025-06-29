import { View, Text } from "react-native";
import React from "react";
import SuccessScreen from "@/components/global/SuccessScreen";
import { Href, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import CustomSafeArea from "@/components/CustomSafeArea";

const ReviewModalSuccess = () => {
  return (
    <CustomSafeArea>
      <SuccessScreen
        successMesssageHeading="Feedback Recieved Successful"
        successMesssageBody="Thank you for your feedback!"
        buttonText=""
        nextFunc={() => {}}
      />
    </CustomSafeArea>
  );
};

export default ReviewModalSuccess;
