import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import TestAppointmentDetailsTemplate from '@/components/templates/labTests/TestAppointmentDetails'
import { useAppointmentStore } from '@/store/zustand/appointment.zustand'

const TestAppointmentDetails = () => {
  const testAppointment = useAppointmentStore(state => state.labAppointmentDetails)
  return (
    <CustomSafeArea>
        <ScrollView>
            <TestAppointmentDetailsTemplate
            testId={testAppointment?.testId as string}
            testDetails={testAppointment as any}
            />
        </ScrollView>
    </CustomSafeArea>
  )
}

export default TestAppointmentDetails

const styles = StyleSheet.create({})