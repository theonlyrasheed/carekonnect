import { StyleSheet } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { Colors } from '@/constants/Colors'
import { TopLeftNavIcons, TopRightNavIcons } from '@/components/navigation/TopNavIcons'

const CartLayout = () => {
  return (
    <Stack screenOptions={{
        headerShown: true,
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle
    }}>
      <Stack.Screen
      name='medicine'
      options={{
        headerShown: true,
        title: "Medicine Cart",
        headerTitleAlign:'center',
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
      />

      <Stack.Screen
      name='test'
      options={{
        headerShown: true,
        title: "Tests Cart",
        headerTitleAlign:'center',
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
      />

    <Stack.Screen
      name='medicine-checkout'
      options={{
        headerShown: false,
      }}
      />

    <Stack.Screen
      name='test-checkout'
      options={{
        headerShown: false,
      }}
      />
    </Stack>
  )
}

export default CartLayout

const styles = StyleSheet.create({
    headerStyle: {
        marginBottom: 33.6,
        backgroundColor: Colors.light.background,
        borderBottomWidth: 0,
    },
    headerTitleStyle: {
        fontSize: 18,
        fontWeight: "bold",
        color: Colors.OTHERS.KYOTO_HOUSE,
    },
})