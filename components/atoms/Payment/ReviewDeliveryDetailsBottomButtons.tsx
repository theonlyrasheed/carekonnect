import { Linking, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Button from '@/components/global/Button'
import { Href, router } from 'expo-router'
import ApplicationRoutes from '@/config/routes'
import { Float } from 'react-native/Libraries/Types/CodegenTypes'
import { cartCheckout } from '@/services/cart.service'
import { useMutation } from '@tanstack/react-query'
import { ICartCheckoutPayload } from '@/interfaces/cart'
import { getLocation } from '@/store/location'
import toast from '@/libs/toast'
import { triggerPayment, confirmPayment } from '@/services/payment.service'
import Toast from 'react-native-toast-message'

type ReviewDeliveryDetailsBottomButtonProps = {
  totalAmount: number,
  cartId: string,
  params: {
    name: string
    address: string
    phoneNumber: string
  },
  subTotal: number
  deliveryFee: number
}

const ReviewDeliveryDetailsBottomButton = ({
  totalAmount,
  cartId,
  params,
  subTotal,
  deliveryFee
}: ReviewDeliveryDetailsBottomButtonProps) => {
  const [checkingOut, setCheckingOut] = useState<boolean>(false)
  const [loading, setLoading] = useState(false)
  const [canConfirm, setCanConfirm] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [reference, setReference] = useState<string | null>(null)

  const checkout = async() => {
    const res = await triggerPayment({
      "provider": "paystack",
      "amount": totalAmount,
      cartId,
      "forWallet": false,
    })

    //  console.log("checkout res: ", res)
     if (!res?.message) {
       Toast({type: "error"})
     }
     setReference(res?.data?.reference)
     Linking.openURL(res?.data?.authorization_url);
     setLoading(false)
     setCanConfirm(true)
  }

  const handleConfirmPayment = async() => {
    if(!reference) {
      toast.error("Payment reference is unavailable")
      return
    }

    router.push({
      pathname: ApplicationRoutes.CART.CHECKOUT.MEDICINE.CONFIRM_PAYMENT_LOADING,
      params: {...params, subTotal, deliveryFee, reference}
    })
  }
  
  return (
    <View style={styles.container}>
      <Button
      text='Make Payment'
      onPress={checkout}
      loading={checkingOut}
      />

      <Button
      text='Confirm Payment'
      onPress={handleConfirmPayment}
      loading={confirming}
      disabled={!canConfirm || confirming}
      />
    </View>
  )
}

export default ReviewDeliveryDetailsBottomButton

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 100,
    marginBottom: 50,
    gap: 4
  }
})