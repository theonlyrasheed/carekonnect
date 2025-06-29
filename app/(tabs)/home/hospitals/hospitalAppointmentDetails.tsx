import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import HospitalAppointmentDetailsTemplate from '@/components/templates/Hospital/HospitalAppointmentDetails'

const HospitalAppointmentDetails = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <HospitalAppointmentDetailsTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default HospitalAppointmentDetails

const styles = StyleSheet.create({})