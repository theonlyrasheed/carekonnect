import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LabTestsList from '@/components/organisms/Appointments/Lab-tests/LabTestsList'
import LabsTestsAndSearch from '@/components/organisms/Appointments/Lab-tests/SingleLabTestsAndSearch'

const labTestsToTake = [
  {title: "Complete Blood Count"},
  {title: "Liver Function Test"},
  {title: "Kidney Function Test"},
]

const SingleLabTestsTemplate = () => {
  return (
    <View style={styles.Container}>
      <LabTestsList tests={labTestsToTake}/>
      <LabsTestsAndSearch/>
    </View>
  )
}

export default SingleLabTestsTemplate

const styles = StyleSheet.create({
    Container: {
        gap: 20,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 100
    }
})