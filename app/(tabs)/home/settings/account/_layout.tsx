import { StyleSheet } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";

const AccountLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: styles.headerTitleStyle,
        headerStyle: styles.headerStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
    >
      <Stack.Screen
        name="profile"
        options={{
          title: "Update Profile",
        }}
      />
      <Stack.Screen
        name="emergency-contact"
        options={{
          title: "Emergency Contact",
        }}
      />
      <Stack.Screen
        name="hmo-provider"
        options={{
          title: "HMO Provider",
        }}
      />
      <Stack.Screen
        name="vitals/index"
        options={{
          title: "Vitals",
        }}
      />
      <Stack.Screen
        name="vitals/update"
        options={{
          title: "Update Vitals",
        }}
      />
    </Stack>
  );
};

export default AccountLayout;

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
