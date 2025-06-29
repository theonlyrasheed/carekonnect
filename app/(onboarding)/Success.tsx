import React from 'react'
import SuccessScreen from '@/components/global/SuccessScreen'
import { Href, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const Success = () => {
  return (
    <SuccessScreen
      successMesssageHeading='Account Created Successfully'
      successMesssageBody='Your account has been created successfully. You may now proceed to sign in.'
      buttonText='Sign in'
      nextFunc={() => router.replace(ApplicationRoutes.AUTH.SIGNIN as Href<string | object>)}
      />
  )
}

export default Success