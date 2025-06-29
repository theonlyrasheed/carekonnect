import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import PrescriptionCard from '@/components/organisms/Appointments/Prescriptions/PrescriptionCard'

const Prescriptions = () => {
  return (
    <CustomSafeArea>
      <ScrollView>
        <View style={styles.container}>
          <PrescriptionCard/>
          <PrescriptionCard/>
          <PrescriptionCard/>
          <PrescriptionCard/>
          <PrescriptionCard/>
          <PrescriptionCard/>
          <PrescriptionCard/>
        </View>
      </ScrollView>
    </CustomSafeArea>
  )
}

export default Prescriptions

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 12
  },
})