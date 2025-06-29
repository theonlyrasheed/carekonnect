import { StyleSheet, ScrollView, Text } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import AppointmentLabTestsTemplate from '@/components/templates/labTests/AppointmentLabs'

const PrescriptionPharmacies = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <AppointmentLabTestsTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default PrescriptionPharmacies

const styles = StyleSheet.create({})