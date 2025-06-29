import { StyleSheet, View } from 'react-native'
import React from 'react'
import DetailsLayout from '@/components/global/DetailsLayout'
import Button from '@/components/global/Button'
import { Colors } from '@/constants/Colors'
import ApplicationRoutes from '@/config/routes'
import { router } from 'expo-router'

const details = [
    {
        label: "Date",
        value: "Monday, 4 Nov 2024"
    },
    {
        label: "Time",
        value: "12:00PM"
    },
    {
        label: "Description",
        value: "I am having chronic headache for days now and i've tried different prescriptions."
    },
    {
        label: "Amount",
        value: "N10,000"
    }
]

const HospitalAppointmentDetailsTemplate = () => {
  return (
    <View style={styles.container}>
      <DetailsLayout
      items={details}
      extraStyles={{backgroundColor: Colors.OTHERS.GREAT_JOY}}
      />

      <Button
      text='Select Payment Method'
      onPress={() => router.push(ApplicationRoutes.HOSPITALS.PAYMENT.PAYMENT_METHOD)}
      />
    </View>
  )
}

export default HospitalAppointmentDetailsTemplate

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        width: '100%',
        gap: 100
    }
})