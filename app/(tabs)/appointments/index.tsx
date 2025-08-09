import { View, StyleSheet } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import AppointmentsTemplate from "@/components/templates/Tabs/AppointmentsNew";

export default function Index() {
  return (
    <CustomSafeArea removeTopSpacing>
      <View style={styles.container}>
        <AppointmentsTemplate />
      </View>
    </CustomSafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
});
