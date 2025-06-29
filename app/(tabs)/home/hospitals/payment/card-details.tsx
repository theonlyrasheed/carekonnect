import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import CardDetailsTemplate from '@/components/templates/Payment/CardDetails'
import ApplicationRoutes from '@/config/routes'
import { RelativePathString } from 'expo-router'

const CardDetails = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <CardDetailsTemplate
            nextUrl={ApplicationRoutes.HOSPITALS.PAYMENT.CONFIRM_PAYMENT as RelativePathString}
            />
        </ScrollView>
    </CustomSafeArea>
  )
}

export default CardDetails

const styles = StyleSheet.create({})