import { StyleSheet } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { Colors } from '@/constants/Colors'
import { TopLeftNavIcons, TopRightNavIcons } from '@/components/navigation/TopNavIcons'

const MedicineCartCheckoutLayout = () => {
  return (
    <Stack screenOptions={{
        headerShown: true,
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle
    }}>
      <Stack.Screen
      name='checkout-details'
      options={{
        headerShown: true,
        title: "Checkout Details",
        headerTitleAlign:'center',
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
      />

      <Stack.Screen
      name='order-summary'
      options={{
        headerShown: true,
        title: "Order Summary",
        headerTitleAlign:'center',
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
      />

    <Stack.Screen
      name='payment-method'
      options={{
        headerShown: true,
        title: "Payment Method",
        headerTitleAlign:'center',
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
      />

    <Stack.Screen
      name='add-card'
      options={{
        headerShown: true,
        title: "Card Details",
        headerTitleAlign:'center',
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
      />

    <Stack.Screen
      name='hmo-pay'
      options={{
        headerShown: true,
        title: "HMO Provider",
        headerTitleAlign:'center',
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
      />

    <Stack.Screen
      name='confirm-payment-loading'
      options={{
        headerShown: true,
        title: "Confirming",
        headerTitleAlign:'center',
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
      />

    <Stack.Screen
      name='payment-success-and-delivery-details'
      options={{
        headerShown: false
      }}
      />

    <Stack.Screen
      name='track-order'
      options={{
        headerShown: true,
        title: "Track Order",
        headerTitleAlign:'center',
        headerStyle: styles.headerStyle,
        headerTitleStyle: styles.headerTitleStyle,
        headerLeft: () => <TopLeftNavIcons />,
        headerRight: () => <TopRightNavIcons />,
      }}
      />
    </Stack>
  )
}

export default MedicineCartCheckoutLayout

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