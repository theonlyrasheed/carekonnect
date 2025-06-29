import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import SuccessScreen from '@/components/global/SuccessScreen'
import ReviewModal from '@/components/organisms/Appointments/ReviewModal'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const LabTestResultReviewSubmitSuccess = () => {
  return (
    <CustomSafeArea>
      <SuccessScreen
      successMesssageHeading="Submitted Successfully!"
      buttonText='Go home'
      nextFunc={() => router.push(ApplicationRoutes.HOSPITALS.LAB.INDEX)}
      />
    </CustomSafeArea>
  )
}

export default LabTestResultReviewSubmitSuccess

const styles = StyleSheet.create({})