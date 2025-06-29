import { StyleSheet, Text, View, KeyboardAvoidingView } from 'react-native'
import React, { useState } from 'react'
import ScreenSection from '@/components/global/ScreenSection'
import SelectDate from '@/components/molecules/Doctors/SelectDate'
import SelectTime from '@/components/molecules/LabTests/SelectTime'
import TwoOptionSelectInputProps from "@/components/global/Inputs/TwoOptionSelectInput"
import Input from '@/components/global/Inputs/TextInput'
import Button from '@/components/global/Button'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const BookHospitalAppointmentForm = () => {
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [appointmentType, setAppointmentType] = useState<string>("Online");
    const [reason, setReason] = useState<string>("");

    const bookAppointment = () => {
      router.push(ApplicationRoutes.HOSPITALS.APPOINTMENT_DETAILS)
    }

  return (
    <View style={styles.container}>
      <ScreenSection
      sectionTitle='Select Date'
      >
        <SelectDate
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        />
      </ScreenSection>

      <ScreenSection
      sectionTitle='Available Time'
      >
        <SelectTime
        showHeader={false}
        selectedTime={selectedTime}
        setSelectedTime={setSelectedTime}
        />
      </ScreenSection>

      <ScreenSection
      sectionTitle='Appointment Type'
      >
        <TwoOptionSelectInputProps
        options={["Online", "In-person"]}
        selectedOption={appointmentType}
        setSelectedOption={setAppointmentType}
        />
      </ScreenSection>

      <KeyboardAvoidingView>
        <Input
        label="Description"
        placeholder='Type in your reasons here'
        name="reason"
        onChangeText={(value) => setReason(value)}
        value={reason}
        numberOfLines={3}
        hideIcon
        />
      </KeyboardAvoidingView>

      <Button
      text='Book Appointment (10,000)'
      onPress={() => router.push(ApplicationRoutes.HOSPITALS.APPOINTMENT_DETAILS)}
      extraStyles={{marginTop: 100}}
      />
    </View>
  )
}

export default BookHospitalAppointmentForm

const styles = StyleSheet.create({
    container: {
        width: "100%",
        gap: 24
    }
})