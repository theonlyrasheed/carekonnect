import { StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import TestDetailsTemplate from '@/components/templates/labTests/Details'


const LabTestDetails = () => {
  return (
    <CustomSafeArea>
      <ScrollView>
        <View style={styles.container}>
            <TestDetailsTemplate/>
        </View>
      </ScrollView>
    </CustomSafeArea>
  )
}

export default LabTestDetails

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 12,
  },
})