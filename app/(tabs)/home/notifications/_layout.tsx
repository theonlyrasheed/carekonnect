import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { router, Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import TopBarButtons from "@/components/molecules/Tabs/Home/TopBarButtons";
import ApplicationRoutes from "@/config/routes";
import SettingIcon from "@/assets/icons/Setting";

const NotificationsLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: styles.headerTitleStyle,
        headerStyle: styles.headerStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
        headerTitleAlign: "left",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Notifications",
        }}
      />
    </Stack>
  );
};

const styles = StyleSheet.create({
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

export default NotificationsLayout;
