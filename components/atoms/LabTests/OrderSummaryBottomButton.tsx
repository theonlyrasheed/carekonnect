import { StyleSheet, View } from 'react-native'
import React from 'react'
import Button from '@/components/global/Button'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const OrderSummaryBottomButtons = () => {

  return (
    <View style={styles.container}>
      <Button
        text='Select Payment Method'
        onPress={() => router.push(ApplicationRoutes.CART.INDEX)}
        />
    </View>
  )
}

export default OrderSummaryBottomButtons;

const styles = StyleSheet.create({
    container: {
        width: '100%',
        gap: 16,
        justifyContent: 'flex-start',
        marginTop: 50
    }
})