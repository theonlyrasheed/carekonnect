import { StyleSheet, ScrollView, Text } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import LabsOfferingTestTemplate from '@/components/templates/labTests/LabsOfferingTest'

const PrescriptionPharmacies = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <LabsOfferingTestTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default PrescriptionPharmacies

const styles = StyleSheet.create({})