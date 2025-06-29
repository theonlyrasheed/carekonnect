import { View, ScrollView } from "react-native";
import React from "react";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import CustomSafeArea from "@/components/CustomSafeArea";
import { RelativePathString, router, useLocalSearchParams } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import toast from "@/libs/toast";
import { confirmPayment } from "@/services/payment.service";

const LoadingConfirmPaymentScreen = () => {
  const {reference, name, address, phoneNumber, subTotal, deliveryFee} = useLocalSearchParams()

    const confirm = async() => {
        if(!reference) {
            toast.error("Payment reference not found")
            return router.back()
        }
        const payload = {provider: "paystack", reference: reference as string}
        const res:any= await confirmPayment(payload)
        // console.log("confirm res: ", res)
        if(res) {
            if(res?.isPending) {
                toast.info("Payment is still pending...")
                return router.back()
            }
            if(res?.transaction) {
                router.push({
                  pathname: ApplicationRoutes.CART.CHECKOUT.MEDICINE.PAYMENT_SUCCESS_AND_DELIVERY_DETAILS as RelativePathString,
                  params: {name, address, phoneNumber, subTotal, deliveryFee}
                })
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
            heading="Confirming, please hold on..."
          />
        </View>
      </ScrollView>
    </CustomSafeArea>
  );
};

export default LoadingConfirmPaymentScreen;
