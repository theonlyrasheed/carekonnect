import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import SuccessScreen from '@/components/global/SuccessScreen'
import ReviewModal from '@/components/organisms/Appointments/ReviewModal'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const LabTestResultDownloadSuccess = () => {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  return (
    <CustomSafeArea>
      <SuccessScreen
      successMesssageHeading="Download Successful!"
      successMesssageBody="How was your experience with out service? We'd love to hear your feedback"
      buttonText='Leave a Review'
      nextFunc={() => setIsModalOpen(true)}
      />

      <ReviewModal
      isOpen={isModalOpen}
      setIsOpen={setIsModalOpen}
      showStars={false}
      onSubmit={() => router.push(ApplicationRoutes.HOSPITALS.LAB.SUBMIT_SUCCESS)}
      />
    </CustomSafeArea>
  )
}

export default LabTestResultDownloadSuccess

const styles = StyleSheet.create({})