import { StyleSheet } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { TopLeftNavIcons, TopRightNavIcons, CartAndHamburgerTopRightIcons } from '@/components/navigation/TopNavIcons'
import { Colors } from '@/constants/Colors'

const HospitalPharmacyRootLayout = () => {
  return (
    <Stack screenOptions={{
      headerShown: true,
      headerStyle: styles.headerStyle,
      headerTitleStyle: styles.headerTitleStyle,
  }}>
      <Stack.Screen
      name="index"
      options={{
        title: "Pharmacy",
        headerTitleAlign: 'left',
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

      <Stack.Screen
      name="upload-prescription"
      options={{
        title: "Upload Prescription",
        headerTitleAlign: 'center',
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

      <Stack.Screen
      name="my-prescriptions"
      options={{
        title: "My Prescriptions",
        headerTitleAlign: 'left',
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <CartAndHamburgerTopRightIcons/>,
      }}
      />
    </Stack>
  )
}

export default HospitalPharmacyRootLayout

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