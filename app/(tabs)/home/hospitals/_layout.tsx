import { StyleSheet } from 'react-native'
import React from 'react'
import { Stack } from "expo-router";
import {
  CartAndHamburgerTopRightIcons,
  TopLeftNavIcons,
  TopRightNavIcons,
} from "@/components/navigation/TopNavIcons";
import { Colors } from "@/constants/Colors";

const HospitalsRootLayout = () => {
  return (
    <Stack screenOptions={{
        headerShown: false,
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
    }}>
      <Stack.Screen
      name="index"
      options={{
        title: "Hospitals",
        headerTitleAlign: 'center',
        headerShown: true,
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

      <Stack.Screen
      name="[hospitalId]"
      options={{
        title: "",
        headerTitleAlign: 'center',
        headerShown: true,
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

      <Stack.Screen
      name="bookHospitalAppointment"
      options={{
        title: "Book Appointment",
        headerTitleAlign: 'center',
        headerShown: true,
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

      <Stack.Screen
      name="hospitalAppointmentDetails"
      options={{
        title: "Appointment Details",
        headerTitleAlign: 'center',
        headerShown: true,
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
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