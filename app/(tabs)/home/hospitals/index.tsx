import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import HospitalsTemplate from '@/components/templates/Hospital'

const Hospitals = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <HospitalsTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default Hospitals

const styles = StyleSheet.create({})