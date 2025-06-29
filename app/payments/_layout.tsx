import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";

const PaymentsLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerStyle: styles.headerStyle,
        headerLeft: () => <TopLeftNavIcons />,
        // headerRight: () => <TopRightNavIcons />,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Payments",
        }}
      />
      <Stack.Screen
        name="add-card"
        options={{
          title: "Card Details",
        }}
      />
      <Stack.Screen
        name="payment-successful"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="confirm-payment-loading"
        options={{
          title: "Confirming Payment",
        }}
      />
      <Stack.Screen
        name="hmo-payment-successful"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="hmo-pay"
        options={{
          title: "Pay via HMO Provider",
        }}
      />

      <Stack.Screen
        name="payment-success-and-delivery-details"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="track-order"
        options={{
          title: "Track Order",
          headerTitleAlign: "center",
        }}
      />
      <Stack.Screen
        name="verify-payment/[reference]"
        options={{
          title: "Confirming Payment",
          headerTitleAlign: "center",
        }}
      />
      <Stack.Screen
        name="payment-failed"
        options={{
          title: "Payment Failed",
          headerTitleAlign: "center",
        }}
      />
    </Stack>
  );
};

export default PaymentsLayout;

const styles = StyleSheet.create({
  headerStyle: {
    marginBottom: 33.6,
    backgroundColor: Colors.light.background,
    borderBottomWidth: 0,
  },
});
