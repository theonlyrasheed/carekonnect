import React from 'react'
import { Stack } from 'expo-router'
import defaultHeaderStyles from '@/constants/DefaultHeaderStyles'

const OnboardingLayout = () => {
  return (
    <Stack>
        <Stack.Screen
        name="LocationPermission"
        options={{
            title: "Location Permission",
            ...defaultHeaderStyles,
        }}
        />
        <Stack.Screen
        name="Address"
        options={{
            title: "Location Permission",
            headerShown: false,
        }}
        />

        <Stack.Screen
        name="Success"
        options={{
            headerShown: false
        }}
        />
    </Stack>
  )
}

export default OnboardingLayout