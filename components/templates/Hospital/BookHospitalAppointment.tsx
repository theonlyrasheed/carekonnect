import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BookHospitalAppointmentForm from '@/components/organisms/Hospital/BookHospitalAppointmentForm'

const BookHospitalAppointmentTemplate = () => {
  return (
    <View style={styles.container}>
      <BookHospitalAppointmentForm/>
    </View>
  )
}

export default BookHospitalAppointmentTemplate

const styles = StyleSheet.create({
    container: {
      width: '100%',
      paddingHorizontal: 20,
      paddingBottom: 100
    }
})