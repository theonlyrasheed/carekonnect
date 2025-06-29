import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HospitalTabs from '@/components/organisms/Hospital/HospitalTabs'
import HospitalSearchBar from '@/components/molecules/Hospital/HospitalSearchBar'

const HospitalsTemplate = () => {
  return (
    <View style={styles.container}>
    <HospitalSearchBar/>
      <HospitalTabs/>
    </View>
  )
}

export default HospitalsTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 20,
        paddingBottom: 100
    }
})