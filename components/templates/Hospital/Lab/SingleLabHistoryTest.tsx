import { StyleSheet, View, Text } from 'react-native'
import React from 'react'
import DetailsLayout from '@/components/global/DetailsLayout'
import { Colors } from '@/constants/Colors'
import Button from '@/components/global/Button'
import TextStyles from '@/constants/TextStyles'
import { router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const details = [
    {
        label: "Test Name",
        value: "Complete Blood Count",
    },
    {
        label: "Test Name",
        value: "Complete Blood Count",
    },
    {
        label: "Test Number",
        value: "123-34566",
    },
    {
        label: "Lab Address",
        value: "Plot 12, Adeola Odeku Street, Victoria Island, Lagos.",
    },
    {
        label: "Date",
        value: "Monday, 4 Nov 2024",
    },
    {
        label: "Time",
        value: "12:00PM",
    },
    {
        label: "Sample Type",
        value: "Blood",
    },
    {
        label: "Status",
        value: "Result Ready",
    },
    {
        label: "Amount",
        value: "₦5,000",
    },
]

const SingleLabHistoryTestTemplate = () => {
  return (
    <View style={styles.container}>
      <DetailsLayout 
        items={details}
      />

      <View style={styles.buttonContainer}>
        <Button
        text='View Result'
        onPress={() => router.push(ApplicationRoutes.HOSPITALS.LAB.Lab_HISTORY_TEST_RESULT)}
        />

        <Text style={styles.contactText}>
        For Support or Complains: 0801-234-5678
        support@medtrustdiagnostics.com
        </Text>
      </View>
    </View>
  )
}

export default SingleLabHistoryTestTemplate

const styles = StyleSheet.create({
    container: {
        width: "100%",
        padding: 16,
        gap: 50
    },
    label: {
        color: Colors.OTHERS.KYOTO_HOUSE,
        fontWeight: '500',
    },
    value: {
        color: Colors.OTHERS.KYOTO_HOUSE,
        fontWeight: '600',
    },
    buttonContainer: {
        width: '100%',
        gap: 40,
        alignItems: 'center'
    },
    contactText: {
        ...TextStyles.BODY.MD,
        fontWeight: '500',
        textAlign: 'center'
    }
})