import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SuccessScreen from '@/components/global/SuccessScreen'
import CustomSafeArea from '@/components/CustomSafeArea'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const EmergencySuccessScreen = () => {
  return (
    <CustomSafeArea>
      <SuccessScreen
      successMesssageHeading="Thank You!"
      successMesssageBody='Thank you for reaching out. This will be treated as soon as possible'
      buttonText="Go Home"
      nextFunc={() => router.push(ApplicationRoutes.HOSPITALS.INDEX)}
      />
    </CustomSafeArea>
  )
}

export default EmergencySuccessScreen

const styles = StyleSheet.create({})