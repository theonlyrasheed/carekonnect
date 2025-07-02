import { View, Text } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import Spacer from "@/components/global/Spacer";
import CustomDatePicker from "@/molecules/Input/CustomDatePicker";

const CreateAppointScreen = () => {
  return (
    <CustomSafeArea removeTopSpacing>
      <Spacer space={30} />
      <CustomDatePicker
        mode="single"
        initialView="month"
        timePicker
        onChange={(e) => console.log({e})}
      />
    </CustomSafeArea>
  );
};

export default CreateAppointScreen;
