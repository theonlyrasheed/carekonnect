import { StyleSheet } from 'react-native'
import React from 'react'
import SuccessScreen from '@/components/global/SuccessScreen'
import { Href, RelativePathString, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const Success = () => {
  return (
    <SuccessScreen
      successMesssageHeading='Email Verification Successful'
      successMesssageBody='Your email has been verified successfully. You may now proceed with your account creation.'
      buttonText='Continue'
      nextFunc={() => router.replace(ApplicationRoutes.AUTH.SIGNIN as RelativePathString)}
      />
  )
}

export default Success

const styles = StyleSheet.create({})