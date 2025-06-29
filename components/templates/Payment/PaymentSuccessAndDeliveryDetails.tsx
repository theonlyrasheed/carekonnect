import { StyleSheet, View } from 'react-native'
import React from 'react'
import SuccessScreen from '@/components/global/SuccessScreen'
import CheckoutDeliveryDetails from '@/components/organisms/payment/CheckoutDeliveryDetails'
import { router, RelativePathString } from 'expo-router'
import ApplicationRoutes from '@/config/routes'
import toast from '@/libs/toast'

const PaymentSuccessAndDeliveryDetailsTemplate = (
  {nextUrl, params}: {
    nextUrl?: RelativePathString
    params: any
  }
) => {
  return (
    <View style={styles.container}>
      <SuccessScreen
      successMesssageHeading="Payment Successful!"
      successMesssageBody='Your payment has been received, and your orders will be delivered to you shortly.'
      buttonText="View Orders"
      // secondbuttonText='Download Receipt'
      nextFunc={() => router.push(nextUrl ?? ApplicationRoutes.PAYEMENTS.TRACK_ORDER)}
      // secondButtonFunc={() => {
      //   toast.success( "Receipt downloaded successfully.")
      // }}
      >
        <CheckoutDeliveryDetails
        showEditButton={false}
        name={params?.name}
        address={params?.address}
        phoneNumber={params?.phoneNumber}
        subTotal={params?.subTotal}
        deliveryFee={params?.deliveryFee}
        />
      </SuccessScreen>
    </View>
  )
}

export default PaymentSuccessAndDeliveryDetailsTemplate

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingBottom: 100
    }
})