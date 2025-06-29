import { StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import EmergencyScreenTemplate from '@/components/templates/Hospital/Emergency'

const EmergencyScreen = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <EmergencyScreenTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default EmergencyScreen

const styles = StyleSheet.create({})