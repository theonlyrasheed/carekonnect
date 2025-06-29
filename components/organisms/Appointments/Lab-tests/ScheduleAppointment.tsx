import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import ScreenSection from '@/components/global/ScreenSection'
import { Colors } from '@/constants/Colors'
import SelectDate from '@/components/molecules/LabTests/SelectDate'
import SelectTime from '@/components/molecules/LabTests/SelectTime'
import Button from '@/components/global/Button'
import ApplicationRoutes from '@/config/routes'
import { Href, router } from 'expo-router'
import { useForm, Controller } from "react-hook-form"
import HomeCollectionAddressInput from '@/components/atoms/LabTests/HomeCollectionAddressInput'
import type { ILabOpeningHours, ILabTest } from '@/interfaces/laboratory'
import { useAppointmentStore } from '@/store/zustand/appointment.zustand'

const ScheduleAppointment = ({
    homeCollection,
    workingHours,
    test
}: {
    homeCollection: boolean
    workingHours: ILabOpeningHours
    test: ILabTest
}) => {
    const updateLabAppointmentDetails = useAppointmentStore(state => state.updateLabAppointmentDetails)

    const [selectedDate, setSelectedDate] = useState<{
        day: string; date: string
    } | null>(null)

    const [selectedTime, setSelectedTime] = useState<{
        time: string
    } | null>(null)

    const [homeAddress, setHomeAddress] = useState<string>("")

    const handleSubmit = () => {
        // console.log("selectedDate: ", selectedDate)
        // console.log("selectedTime: ", selectedTime)
        updateLabAppointmentDetails({
            testId: test.id,
            testName: test?.name,
            testNumber: "",
            labName: test?.laboratoryDetails?.name,
            labAddress: test?.laboratoryDetails?.address ?? null,
            date: `${selectedDate?.day} ${selectedDate?.date}`,
            time: `${selectedTime?.time}`,
            amount: test?.price,
            homeAddress,
        })
        router.push(ApplicationRoutes.LAB_TESTS.TEST_APPOINTMENT_DETAILS)
    }

  return (
    <ScreenSection
    titleStyles={{color: Colors.light.text, fontWeight: '700'}}
    sectionTitle='Schedule Appointment'
    >
        <View style={styles.dateAndTimeSelectorContainer}>
            <SelectDate
            workingHours={workingHours}
            setSelectedDate={setSelectedDate}
            selectedDate={selectedDate}
            />

            {
                selectedDate && (
                    <SelectTime
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    setSelectedTime={setSelectedTime}
                    workingHours={workingHours}
                    />
                )
            }
            
            {
                homeCollection && (
                    <HomeCollectionAddressInput
                    onChange={(value) => setHomeAddress(value)}
                    value={homeAddress as string}
                    />
                )
            }
        </View>

        <View style={{width: '100%', gap: 24, marginTop: 60, marginBottom: 60}}>
            <Button
            text="Book Appointment"
            onPress={handleSubmit}
            />

            {
                homeCollection == false && (
                    <Button
                    text="Book Using Home Collection option"
                    variant='secondary'
                    onPress={() => router.push(ApplicationRoutes.LAB_TESTS.BOOK_TEST_HOME_COLLECTION_OPTION.replace("[id]", test.id) as Href)}
                    />
                )
            }
        </View>
    </ScreenSection>
  )
}

export default ScheduleAppointment

const styles = StyleSheet.create({
    dateAndTimeSelectorContainer: {
        gap: 24,
        alignItems: 'center',
        justifyContent: 'flex-start'
    }
})