import { StyleSheet } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import PaymentMethodsNew from '@/components/templates/Payment/PaymentMethods'
import ApplicationRoutes from '@/config/routes'
import { RelativePathString, useLocalSearchParams } from 'expo-router'
import { IPaymentType } from '@/interfaces/payment'

const LabTestsPaymentMethod = () => {
  const { id: cartId } = useLocalSearchParams()
  
  const paymentConfig = {
    type: "inventory" as IPaymentType, 
    entityId: (cartId as string) || "",
  }

  const navigationOptions = {
    creditCard: ApplicationRoutes.CART.CHECKOUT.MEDICINE.ADD_CARD as RelativePathString,
    hmo: ApplicationRoutes.CART.CHECKOUT.MEDICINE.HMO_PAY as RelativePathString,
  }
  return (
    <CustomSafeArea>
      <PaymentMethodsNew 
        paymentConfig={paymentConfig}
        navigationOptions={navigationOptions}
      />
    </CustomSafeArea>
  )
}

export default LabTestsPaymentMethod

const styles = StyleSheet.create({})