import { Text, View } from 'react-native'
import React from 'react'
import SuccessScreen from '@/components/global/SuccessScreen'
import { RelativePathString, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const ReviewSubmitSuccess = () => {
  return (
    <SuccessScreen
    successMesssageHeading="Submitted Successfully!"
    successMesssageBody="Your feedback has been submitted successfully"
    buttonText="Go Home"
    // nextFunc={() => router.replace(ApplicationRoutes.TABS.APPOINTMENTS.INDEX as RelativePathString)}
    nextFunc={() => router.back()}
    />
  )
}

export default ReviewSubmitSuccess