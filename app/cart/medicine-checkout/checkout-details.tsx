import { ScrollView } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import CheckoutDetailsTemplate from '@/components/templates/Payment/CheckoutDetails'
import ApplicationRoutes from '@/config/routes'
import { RelativePathString } from 'expo-router'

export const CheckoutDetails = () => {
  return (
    <CustomSafeArea>
        <ScrollView>
            <CheckoutDetailsTemplate nextUrl={ApplicationRoutes.CART.CHECKOUT.MEDICINE.ORDER_SUMMARY as RelativePathString}/>
        </ScrollView>
    </CustomSafeArea>
  )
}

export default CheckoutDetails