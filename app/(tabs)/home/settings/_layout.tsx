import { StyleSheet } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";

const SettingLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: styles.headerTitleStyle,
        headerStyle: styles.headerStyle,
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Profile",
          headerShown: true,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
        }}
      />
    </Stack>
  );
};

export default SettingLayout;

const styles = StyleSheet.create({
  container: {},
  headerTitleStyle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  headerStyle: {
    backgroundColor: Colors.light.background,
    borderBottomWidth: 0,
  },
});
