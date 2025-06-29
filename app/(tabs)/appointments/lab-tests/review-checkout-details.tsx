import { StyleSheet, Text, ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import ReviewCheckoutDetailsTemplate from '@/components/templates/Payment/ReviewCheckoutDetails'

const ReviewCheckoutDetails = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <ReviewCheckoutDetailsTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default ReviewCheckoutDetails

const styles = StyleSheet.create({})