import { View, Text } from "react-native";
import React, { useEffect } from "react";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import CustomSafeArea from "@/components/CustomSafeArea";
import { router, useLocalSearchParams } from "expo-router";
import ApplicationRoutes from "@/config/routes";

const LoadingConfirmPaymentScreen = () => {
  const params = useLocalSearchParams();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      router.push(ApplicationRoutes.PAYEMENTS.PAYMENT_SUCCESS_AND_DELIVERY_DETAILS);
      router.replace({pathname:ApplicationRoutes.PAYEMENTS.HMO_PAYMENT_SUCCESS, params})
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <CustomSafeArea>
      <FullScreenLoader
        heading="Confirming, please hold on..."
        size="large"
        hideLoadingText
      />
    </CustomSafeArea>
  );
};

export default LoadingConfirmPaymentScreen;
