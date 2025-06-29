import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import SuccessScreen from '@/components/global/SuccessScreen'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const LabTestPaymentSuccessScreen = () => {
  return (
      <SuccessScreen
      successMesssageHeading='Payment Successful!'
      successMesssageBody='Your request has been submitted. A notification will be sent to you once an update is made.'
      buttonText="Go Home"
      nextFunc={() => router.replace(ApplicationRoutes.LABS.INDEX)}
      />
  )
}

export default LabTestPaymentSuccessScreen

const styles = StyleSheet.create({})