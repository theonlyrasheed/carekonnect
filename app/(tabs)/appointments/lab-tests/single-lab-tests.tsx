import { StyleSheet, ScrollView, Text } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import SingleLabTestsTemplate from '@/components/templates/labTests/SingleLabTests'

const SingleLabTests = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <SingleLabTestsTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default SingleLabTests

const styles = StyleSheet.create({})