import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LabTestsList from '@/components/organisms/Appointments/Lab-tests/LabTestsList'
import LabsAndSearch from '@/components/organisms/Appointments/Lab-tests/LabsAndSearch'
import ApplicationRoutes from '@/config/routes'
import { RelativePathString } from 'expo-router'

const labTestsToTake = [
  {
      title: "Complete Blood Count",
      href: ApplicationRoutes.LAB_TESTS.LABS_OFFERING_A_TEST as RelativePathString
  },
  {
      title: "Liver Function Test",
      href: ApplicationRoutes.LAB_TESTS.LABS_OFFERING_A_TEST as RelativePathString
  },
  {
      title: "Kidney Function Test",
      href: ApplicationRoutes.LAB_TESTS.LABS_OFFERING_A_TEST as RelativePathString
  },
]

const AppointmentLabTestsTemplate = () => {
  return (
    <View style={styles.Container}>
      <LabTestsList tests={labTestsToTake}/>
      <LabsAndSearch/>
    </View>
  )
}

export default AppointmentLabTestsTemplate

const styles = StyleSheet.create({
    Container: {
        gap: 20,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 100
    }
})