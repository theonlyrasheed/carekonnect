import { StyleSheet, ScrollView, Text } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import PrescriptionPharmaciesTemplate from '@/components/templates/Prescriptions/PrescriptionPharmaciesTemplate'

const PrescriptionPharmacies = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <PrescriptionPharmaciesTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default PrescriptionPharmacies

const styles = StyleSheet.create({})