import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import { Text, View } from "react-native";

export default function Tab() {
  return (
    <CustomSafeArea removeTopSpacing>
      <View />
      <Text>Prescriptions</Text>
    </CustomSafeArea>
  );
}
