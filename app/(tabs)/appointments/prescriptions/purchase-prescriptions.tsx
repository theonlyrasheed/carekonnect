import { StyleSheet, ScrollView, Text } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import PurchasePrescriptionsTemplate from '@/components/templates/Prescriptions/PurchasePrescriptions'

const PurchasePrescriptions = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <PurchasePrescriptionsTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default PurchasePrescriptions

const styles = StyleSheet.create({})