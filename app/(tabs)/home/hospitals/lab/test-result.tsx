import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import TestResultTemplate from '@/components/templates/Hospital/Lab/TestResult'

const HospitalLabTestResultScreen = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <TestResultTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default HospitalLabTestResultScreen

const styles = StyleSheet.create({})