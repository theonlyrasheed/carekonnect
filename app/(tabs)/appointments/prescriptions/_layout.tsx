import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";
import { CartAndMenuIcons } from "@/components/global/Nav/CartAndMenu";

const PrescriptionsLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Prescriptions",
          headerShown: true,
          headerTitleAlign: "center",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
        }}
      />
      <Stack.Screen
        name="[appointmentId]"
        options={{
          title: "Appointment ID - 0123 2345",
          headerTitleAlign: "center",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
        }}
      />

      <Stack.Screen
        name="my-prescription"
        options={{
          title: "My Prescription",
          headerTitleAlign: "center",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
        }}
      />

      <Stack.Screen
        name="my-prescriptions"
        options={{
          title: "My Prescriptions",
          headerTitleAlign: "center",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
        }}
      />

      <Stack.Screen
        name="purchase-prescriptions"
        options={{
          title: "Drug Prescriptions",
          headerTitleAlign: "center",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
        }}
      />

      <Stack.Screen
        name="prescription-pharmacies"
        options={{
          title: "Buy Amoxicillin",
          headerTitleAlign: "left",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndMenuIcons />,
        }}
      />

      <Stack.Screen
        name="pharmacy-drugs"
        options={{
          title: "Southwood Pharmacy",
          headerTitleAlign: "left",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <CartAndMenuIcons />,
        }}
      />

      <Stack.Screen
        name="upload-prescription"
        options={{
          title: "Upload Prescription",
          headerTitleAlign: "left",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
          headerRight: () => <TopRightNavIcons />,
        }}
      />
      <Stack.Screen
        name="create"
        options={{
          title: "Create Prescription",
          headerTitleAlign: "left",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
        }}
      />
      <Stack.Screen
        name="preview"
        options={{
          title: "Create Prescription",
          headerTitleAlign: "left",
          headerStyle: styles.headerStyle,
          headerTitleStyle: styles.headerTitleStyle,
          headerLeft: () => <TopLeftNavIcons />,
        }}
      />
    </Stack>
  );
};

export default PrescriptionsLayout;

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
