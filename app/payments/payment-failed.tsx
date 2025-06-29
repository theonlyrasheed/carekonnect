import React from "react";
import { router, useLocalSearchParams } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import CustomSafeArea from "@/components/CustomSafeArea";
import ErrorFallback from "@/components/global/ErrorFallback";

const PaymentFailedScreen = () => {
  const { errorMessage } = useLocalSearchParams();

  const message =
    (errorMessage as string) ||
    "We couldn't process your payment. Please try again or contact support if the problem persists.";

    return (
    <CustomSafeArea>
      <ErrorFallback
        title="Payment Verification Failed"
        message={message}
        buttonText="Go Home"
        onPress={() => router.push(ApplicationRoutes.TABS.HOME)}
      />
    </CustomSafeArea>
  );
};

export default PaymentFailedScreen;
