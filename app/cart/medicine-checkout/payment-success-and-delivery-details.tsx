import { StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import PaymentSuccessAndDeliveryDetailsTemplate from '@/components/templates/Payment/PaymentSuccessAndDeliveryDetails'
import ApplicationRoutes from '@/config/routes'
import { RelativePathString, useLocalSearchParams } from 'expo-router'

const PaymentSuccessAndDeliveryDetails = () => {
  const params = useLocalSearchParams()
  return (
    <CustomSafeArea>
        <ScrollView>
            <PaymentSuccessAndDeliveryDetailsTemplate
            nextUrl={ApplicationRoutes.ORDERS.INDEX as RelativePathString}
            params={params}
            />
        </ScrollView>
    </CustomSafeArea>
  )
}

export default PaymentSuccessAndDeliveryDetails

const styles = StyleSheet.create({})