import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import UploadPrescriptionTemplate from '@/components/templates/Hospital/Pharmacy/UploadPrescription'

const UploadPrescription = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <UploadPrescriptionTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default UploadPrescription

const styles = StyleSheet.create({})