import { StyleSheet, ScrollView, View } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import SuccessScreen from '@/components/global/SuccessScreen'
import ApplicationRoutes from '@/config/routes'
import { router } from 'expo-router'
import Toast from 'react-native-toast-message'
import DetailsLayout from '@/components/global/DetailsLayout'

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

const HospitalAppointmentPaymentSuccess = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <View style={styles.container}>
                <SuccessScreen
                successMesssageHeading="Payment Successful!"
                successMesssageBody='Your request has been submitted and forwarded to the expert. A notification will be sent to you once an update is made.'
                buttonText="Check Appointment"
                secondbuttonText='Download Receipt'
                nextFunc={() => router.push(ApplicationRoutes.HOSPITALS.APPOINTMENT_DETAILS)}
                secondButtonFunc={() => {
                    Toast.show({
                    text1: "Success!",
                    text2: "Receipt downloaded successfully."
                    })
                }}
                >
                    <DetailsLayout
                    items={details}
                    />
                </SuccessScreen>
            </View>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default HospitalAppointmentPaymentSuccess

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingBottom: 100
    }
})