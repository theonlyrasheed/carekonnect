import { StyleSheet } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { TopLeftNavIcons, TopRightNavIcons } from '@/components/navigation/TopNavIcons'
import { Colors } from '@/constants/Colors'

const EmergencyRootLayout = () => {
  return (
    <Stack screenOptions={{
      headerShown: true,
      headerStyle: styles.headerStyle,
      headerTitleStyle: styles.headerTitleStyle,
  }}>
      <Stack.Screen
      name="index"
      options={{
        title: "Emergency",
        headerTitleAlign: 'center',
        headerLeft: () => <TopLeftNavIcons/>,
        headerRight: () => <TopRightNavIcons/>,
      }}
      />

      <Stack.Screen
      name="success"
      options={{
        headerShown: false
      }}
      />
    </Stack>
  )
}

export default EmergencyRootLayout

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