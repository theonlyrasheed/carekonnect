import React from 'react'
import SuccessScreen from '@/components/global/SuccessScreen'
import { Href, RelativePathString, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const AccountRecoverySuccess = () => {
  return (
    <SuccessScreen
      successMesssageHeading='Password Reset Successfully'
      successMesssageBody='Your password has been reset successfully. Kindly proceed to sign in with your new password.'
      buttonText='Sign in'
      nextFunc={() => router.replace(ApplicationRoutes.AUTH.SIGNIN as RelativePathString)}
      />
  )
}

export default AccountRecoverySuccess