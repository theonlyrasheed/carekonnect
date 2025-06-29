import { StyleSheet, View } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import ResultTemplate from '@/components/templates/labTests/Result'


const LabTestResult = () => {
  return (
    <CustomSafeArea>
        <View style={styles.container}>
          <ResultTemplate/>
        </View>
    </CustomSafeArea>
  )
}

export default LabTestResult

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