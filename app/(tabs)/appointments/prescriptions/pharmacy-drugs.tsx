import { StyleSheet, ScrollView, Text } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import PharmacyDrugsTemplate from '@/components/templates/Prescriptions/PharmacyDrugs'

const PharmacyDrugs = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <PharmacyDrugsTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default PharmacyDrugs

const styles = StyleSheet.create({})