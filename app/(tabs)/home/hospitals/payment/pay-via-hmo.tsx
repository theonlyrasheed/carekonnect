import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import PayViaHMOTemplate from '@/components/templates/Payment/PayViaHMO'
import { RelativePathString } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const PayViaHMO = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <PayViaHMOTemplate nextUrl={ApplicationRoutes.HOSPITALS.PAYMENT.CONFIRM_HMO_PAYMENT as RelativePathString}/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default PayViaHMO

const styles = StyleSheet.create({})