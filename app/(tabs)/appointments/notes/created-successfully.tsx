import { View, Text } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import SuccessScreen from "@/components/global/SuccessScreen";
import { router } from "expo-router";
import { APP_ROUTES } from "@/config/routes";

const NoteCreatedSuccessfullyScreen = () => {
  return (
    <CustomSafeArea removeTopSpacing>
      <SuccessScreen
        successMesssageHeading="Note Created Successfully"
        successMesssageBody="A new note has been added successfully. A notification will be sent to your patient."
        buttonText="Go Home"
        nextFunc={() => {
          router.push(APP_ROUTES.HOME.INDEX);
        }}
      />
    </CustomSafeArea>
  );
};

export default NoteCreatedSuccessfullyScreen;
