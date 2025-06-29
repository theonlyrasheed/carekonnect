import React, { useEffect } from "react";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import CustomSafeArea from "@/components/CustomSafeArea";
import { RelativePathString, router, useLocalSearchParams } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import toast from "@/libs/toast";
import { confirmPayment } from "@/services/payment.service";
import { ScrollView } from "react-native";
import { View } from "react-native";

const LoadingConfirmPaymentScreen = () => {
  const {reference, subTotal} = useLocalSearchParams()

    const confirm = async() => {
        if(!reference) {
            toast.error("Payment reference not found")

            return router.back()
        }
        const payload = {provider: "paystack", reference: reference as string}
        // console.log("payload: ", payload)
        const res:any= await confirmPayment(payload)
        // console.log("confirm res: ", res)
        if(res) {
            if(res?.isPending) {
                toast.info("Payment is still pending...")
                return router.back()
            }
            if(res?.transaction?.status == "SUCCESS") {
                router.push({
                  pathname: ApplicationRoutes.CART.CHECKOUT.TEST.PAYMENT_SUCCESS as RelativePathString,
                  params: {subTotal}
                })
            } else {
              toast.error("Payment was unsuccessful")
              return router.back()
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
