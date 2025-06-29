import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import PurchasePrescriptionsList from '@/components/organisms/Appointments/Prescriptions/PurchasePrescriptionsList'
import DrugsAndSearch from '@/components/organisms/Appointments/Prescriptions/DrugsAndSearch'

const prescriptionsToBuy = [
  {
      title: "Amoxicillin 500mg",
      description: "1 capsule, three times daily for 7 days",
  },
  {
      title: "Paracetamol 500mg",
      description: "1 tablet, every 6 hours as needed for up to 5 days",
  },
  {
      title: "Loratadine 10mg",
      description: "1 tablet, once daily for 14 days",
  },
]

const PharmacyDrugsTemplate = () => {
  return (
    <View style={styles.Container}>
      <PurchasePrescriptionsList prescriptions={prescriptionsToBuy}/>
      <DrugsAndSearch/>
    </View>
  )
}

export default PharmacyDrugsTemplate

const styles = StyleSheet.create({
    Container: {
        gap: 20,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 20
    }
})