import { StyleSheet, ScrollView, View } from 'react-native'
import React from 'react'
import CustomSafeArea from '@/components/CustomSafeArea'
import FullScreenLoader from '@/components/global/Loader/FullScreenLoader'
import { router, useLocalSearchParams } from 'expo-router'
import { confirmPayment } from '@/services/payment.service'
import toast from '@/libs/toast'
import ApplicationRoutes from '@/config/routes'

const ConfirmPaymentForTestScreen = () => {
    const {reference} = useLocalSearchParams()

    const confirm = async() => {
        if(!reference) {
            toast.error("Payment reference not found")

            return router.back()
        }
        const payload = {provider: "paystack", reference: reference as string}
        // console.log("payload: ", payload)
        const res: any = await confirmPayment(payload)
        if(res) {
            console.log("confirm res: ", res)
            if(res?.isPending) {
                toast.info("Payment is still pending...")
                return router.back()
            }
            if(res?.transaction) {
                router.push(ApplicationRoutes.LAB_TESTS.CHECKOUT.PAYMENT_SUCCESS)
            }
        }
    }

    React.useEffect(() => {
        confirm()
    }, [])
  return (
    <CustomSafeArea>
        <ScrollView>
            <View style={{paddingHorizontal: 20}}>
                <FullScreenLoader
                heading='Confirming, please hold on...'
                />
            </View>
      </ScrollView>
    </CustomSafeArea>
  )
}

export default ConfirmPaymentForTestScreen