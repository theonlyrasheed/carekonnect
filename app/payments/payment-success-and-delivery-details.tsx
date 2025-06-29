import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import PaymentSuccessAndDeliveryDetailsTemplate from '@/components/templates/Payment/PaymentSuccessAndDeliveryDetails'

const PaymentSuccessAndDeliveryDetails = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <PaymentSuccessAndDeliveryDetailsTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default PaymentSuccessAndDeliveryDetails

const styles = StyleSheet.create({})