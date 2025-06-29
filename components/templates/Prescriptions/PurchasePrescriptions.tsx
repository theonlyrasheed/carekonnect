import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import PurchasePrescriptionsList from '@/components/organisms/Appointments/Prescriptions/PurchasePrescriptionsList'
import PharmaciesAndSearch from '@/components/organisms/Appointments/Prescriptions/PharmaciesAndSearch'
import ApplicationRoutes from '@/config/routes'
import { RelativePathString } from 'expo-router'

const prescriptionsToBuy = [
  {
      title: "Amoxicillin 500mg",
      description: "1 capsule, three times daily for 7 days",
      href: ApplicationRoutes.PRESCRIPTIONS.PRESCRIPTION_PHARMACIES as RelativePathString
  },
  {
      title: "Paracetamol 500mg",
      description: "1 tablet, every 6 hours as needed for up to 5 days",
      href: ApplicationRoutes.PRESCRIPTIONS.PRESCRIPTION_PHARMACIES as RelativePathString
  },
  {
      title: "Loratadine 10mg",
      description: "1 tablet, once daily for 14 days",
      href: ApplicationRoutes.PRESCRIPTIONS.PRESCRIPTION_PHARMACIES as RelativePathString
  },
]

const PurchasePrescriptionsTemplate = () => {
  return (
    <View style={styles.Container}>
      <PurchasePrescriptionsList prescriptions={prescriptionsToBuy}/>
      <PharmaciesAndSearch/>
    </View>
  )
}

export default PurchasePrescriptionsTemplate

const styles = StyleSheet.create({
    Container: {
        gap: 20,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 100
    }
})