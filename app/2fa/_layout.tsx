import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { TopLeftNavIcons } from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";

const TwoFALayout = () => {
  return (
    <Stack
      screenOptions={{
        headerStyle: styles.headerStyle,
        headerLeft: () => <TopLeftNavIcons />,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Two-factor Authentication",
        }}
      />
      <Stack.Screen
        name="verify"
        options={{
          title: "Two-factor Authentication",
        }}
      />

      <Stack.Screen
        name="success"
        options={{
          headerShown: false,
          title: "Two-factor Authentication",
        }}
      />
    </Stack>
  );
};

export default TwoFALayout;

const styles = StyleSheet.create({
  headerStyle: {
    marginBottom: 33.6,
    backgroundColor: Colors.light.background,
    borderBottomWidth: 0,
  },
});
