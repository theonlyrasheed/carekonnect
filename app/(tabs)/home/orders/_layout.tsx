// app/orders/_layout.js
import { Stack, useSegments } from "expo-router";
import { StyleSheet, View } from "react-native";
import React from "react";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";

const OrdersLayout = () => {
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
          title: "Orders",
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Orders",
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

export default OrdersLayout;
