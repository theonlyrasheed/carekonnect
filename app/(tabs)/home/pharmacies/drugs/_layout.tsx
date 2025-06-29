import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Stack, useLocalSearchParams } from "expo-router";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import { CartAndMenuIcons } from "@/components/global/Nav/CartAndMenu";

const PharmacyDrugsScreen = () => {
  const { name } = useLocalSearchParams<{ name: string }>();
  
  return (
    <Stack>
      <Stack.Screen
        name="[id]"
        options={{
          title: name || "Pharmacy Drugs",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndMenuIcons />,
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

export default PharmacyDrugsScreen;
