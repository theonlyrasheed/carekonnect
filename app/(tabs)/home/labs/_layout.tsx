import { View, Text } from "react-native";
import React from "react";
import { Stack, useLocalSearchParams } from "expo-router";
import { StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import {
  CartAndHamburgerTopRightIcons,
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";

const LabsLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Labs",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
        }}
      />

      <Stack.Screen
        name="[id]"
        options={{
          // title: "Labratory",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndHamburgerTopRightIcons />,
        }}
      />
    </Stack>
  );
};

const styles = StyleSheet.create({
  headerStyle: {
    backgroundColor: Colors.light.background,
    borderBottomWidth: 0,
  },
  headerTitleStyle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
});

export default LabsLayout;
