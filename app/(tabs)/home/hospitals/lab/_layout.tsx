import { StyleSheet } from 'react-native'
import React from 'react'
import { Stack } from "expo-router";
import {
  CartAndHamburgerTopRightIcons,
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";

const HospitalLabServiceRootLayout = () => {
  return (
    <Stack screenOptions={{
        headerShown: false,
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
    }}>
      <Stack.Screen
      name="index"
      options={{
        title: "Available Tests",
        headerTitleAlign: 'left',
        headerShown: true,
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

    <Stack.Screen
      name="history"
      options={{
        title: "Lab History",
        headerTitleAlign: 'center',
        headerShown: true,
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

    <Stack.Screen
      name="[labTestId]"
      options={{
        title: "Complete Blood Count (CBC)",
        headerTitleAlign: 'center',
        headerShown: true,
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

    <Stack.Screen
      name="test-result"
      options={{
        title: "Complete Blood Count (CBC)",
        headerTitleAlign: 'center',
        headerShown: true,
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

    <Stack.Screen
      name="download-successful"
      options={{
        headerShown: false
      }}
      />

    <Stack.Screen
      name="submit-successful"
      options={{
        headerShown: false
      }}
      />
    </Stack>
  )
}

export default HospitalLabServiceRootLayout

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