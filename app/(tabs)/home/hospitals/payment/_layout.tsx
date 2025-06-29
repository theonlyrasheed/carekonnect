import { StyleSheet } from 'react-native'
import React from 'react'
import { Stack } from "expo-router";
import {
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";

const HospitalsRootLayout = () => {
  return (
    <Stack screenOptions={{
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
    }}>
      <Stack.Screen
      name="payment-method"
      options={{
        title: "Payment Method",
        headerTitleAlign: 'center',
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

    <Stack.Screen
      name="card-details"
      options={{
        title: "Card Details",
        headerTitleAlign: 'center',
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

    <Stack.Screen
      name="confirm-payment"
      options={{
        title: "Confirm Payment",
        headerTitleAlign: 'center',
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

    <Stack.Screen
      name="confirm-hmo-status"
      options={{
        title: "Confirm HMO Status",
        headerTitleAlign: 'center',
      }}
      />

    <Stack.Screen
      name="pay-via-hmo"
      options={{
        title: "Pay Via HMO",
        headerTitleAlign: 'center',
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

    <Stack.Screen
      name="confirm-hmo-payment"
      options={{
        title: "Confirm HMO Status",
        headerTitleAlign: 'left',
      }}
      />

    <Stack.Screen
      name="payment-success"
      options={{
        headerShown: false,
      }}
      />
    </Stack>
  )
}

export default HospitalsRootLayout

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
})