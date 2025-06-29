import { StyleSheet, ScrollView, Text } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import MyPrescriptionTemplate from '@/components/templates/Hospital/Pharmacy/MyPrescription'

const HospitalPharmacyMyPrescriptionScreen = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <MyPrescriptionTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default HospitalPharmacyMyPrescriptionScreen