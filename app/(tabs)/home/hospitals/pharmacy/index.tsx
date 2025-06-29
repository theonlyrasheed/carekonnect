import { StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import HospitalPharmacyScreenTemplate from '@/components/templates/Hospital/Pharmacy'

const HospitalPharmacyScreen = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <HospitalPharmacyScreenTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default HospitalPharmacyScreen

const styles = StyleSheet.create({})