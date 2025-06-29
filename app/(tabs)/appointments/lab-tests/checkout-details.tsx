import { ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import CheckoutDetailsTemplate from '@/components/templates/Payment/CheckoutDetails'

export const CheckoutDetails = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <CheckoutDetailsTemplate/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default CheckoutDetails