import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DetailsLayout from '@/components/global/DetailsLayout'
import Button from '@/components/global/Button'
import { Href, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'

const testDetails = [
    {
        label: "Test Name",
        value: "Complete Blood Count"
    },
    {
        label: "Lab Name",
        value: "Medtrust Diagnostics"
    },
    {
        label: 'Test Number',
        value: '123-34566'
    },
    {
        label: "Test Mode",
        value: 'Lab Appointment'
    },
    {
        label: 'Lab Address',
        value: 'Plot 12, Adeola Odeku Street, Victoria Island, Lagos.'
    },
    {
        label: "Date",
        value: "Monday, 4 Nov 2024"
    },
    {
        label: "Time",
        value: "12:00PM"
    },
    {
        label: 'Sample Type',
        value: "Blood"
    },
    {
        label: "Status",
        value: 'Completed',
    },
    {
        label: 'Amount',
        value: "N5,000"
    }
]

const TestDetailsTemplate = () => {
  return (
    <View style={styles.container}>
      <DetailsLayout
      items={testDetails}
      />

      <Button
      text='View Result'
      onPress={() => router.push(ApplicationRoutes.LAB_TESTS.LAB_TEST_RESULT)}
      />
    </View>
  )
}

export default TestDetailsTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        flex: 1,
        gap: 60,
        justifyContent: 'flex-start',
        marginBottom: 100
    }
})