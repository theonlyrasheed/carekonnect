import { StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import HospitalLabHistoryTemplate from '@/components/templates/Hospital/Lab/History'

const HospitalLabHistory = () => {
  return (
    <CustomSafeArea>
      <ScrollView>
        <HospitalLabHistoryTemplate/>
      </ScrollView>
    </CustomSafeArea>
  )
}

export default HospitalLabHistory

const styles = StyleSheet.create({})