import { Text, View } from 'react-native'
import React from 'react'
import SuccessScreen from '@/components/global/SuccessScreen'
import { Href, RelativePathString, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const ResultDownloadSuccess = () => {
  return (
    <SuccessScreen
    successMesssageHeading="Download Successful!"
    successMesssageBody="Your result has been saved to your device"
    buttonText="Go Home"
    nextFunc={() => router.replace(ApplicationRoutes.LAB_TESTS.TESTS_TO_TAKE as RelativePathString)}
    />
  )
}

export default ResultDownloadSuccess