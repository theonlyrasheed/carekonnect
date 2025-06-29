import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import ConfirmPaymentTemplate from '@/components/templates/Payment/ConfirmPayment'
import { RelativePathString } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const ConfirmPayment = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <ConfirmPaymentTemplate nextUrl={ApplicationRoutes.HOSPITALS.PAYMENT.PAYMENT_SUCCESS as RelativePathString}/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default ConfirmPayment

const styles = StyleSheet.create({})