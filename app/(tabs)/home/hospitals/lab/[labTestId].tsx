import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import SingleLabHistoryTestTemplate from '@/components/templates/Hospital/Lab/SingleLabHistoryTest'

const SingleLabHistoryTest = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <SingleLabHistoryTestTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default SingleLabHistoryTest

const styles = StyleSheet.create({})