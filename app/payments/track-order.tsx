import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import TrackOrderTemplate from '@/components/templates/Payment/TrackOrder'

const TrackOrder = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <TrackOrderTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default TrackOrder

const styles = StyleSheet.create({})