import { ScrollView } from 'react-native'
import React from 'react'
import BookHospitalAppointmentTemplate from '@/components/templates/Hospital/BookHospitalAppointment'
import CustomSafeArea from '@/components/CustomSafeArea'

const BookHospitalAppointment = () => {
  return (
    <CustomSafeArea>
      <ScrollView>
        <BookHospitalAppointmentTemplate/>
      </ScrollView>
    </CustomSafeArea>
  )
}

export default BookHospitalAppointment