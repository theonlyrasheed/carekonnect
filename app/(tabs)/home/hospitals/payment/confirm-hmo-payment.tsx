import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import ConfirmPaymentTemplate from '@/components/templates/Payment/ConfirmPayment'
import { RelativePathString } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const ConfirmHMOPayment = () => {
  return (
    <ConfirmPaymentTemplate nextUrl={ApplicationRoutes.HOSPITALS.PAYMENT.PAYMENT_SUCCESS as RelativePathString}/>
  )
}

export default ConfirmHMOPayment

const styles = StyleSheet.create({})