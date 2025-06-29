import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import ConfirmPaymentTemplate from '@/components/templates/Payment/ConfirmPayment'
import { RelativePathString } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const ConfirmHMOStatus = () => {
  return (
    <ConfirmPaymentTemplate nextUrl={ApplicationRoutes.HOSPITALS.PAYMENT.PAY_VIA_HMO as RelativePathString}/>
  )
}

export default ConfirmHMOStatus

const styles = StyleSheet.create({})