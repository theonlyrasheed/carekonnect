import React, { useEffect } from "react";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import CustomSafeArea from "@/components/CustomSafeArea";
import { router, useLocalSearchParams } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { useMutation } from "@tanstack/react-query";
import { confirmPayment } from "@/services/payment.service";
import { Alert, Modal } from "react-native";
import Button from "@/components/global/Button";
import EmptyFallback from "@/components/global/EmptyFallback";
import { useCountdown } from "usehooks-ts";
import { ThemedView } from "@/components/ThemedView";
import PaymentModal from "@/app/payments/verify-payment/payment-modal";

const VerifyPaymentScreen = () => {
  const { reference, paymentType } = useLocalSearchParams();
  const [countError, setCountError] = React.useState(0);
  const [isPending, setIsPending] = React.useState(false);
  const [showPay, setShowPay] = React.useState(true);
  const [count, { startCountdown, stopCountdown, resetCountdown }] =
    useCountdown({
      countStart: 120,
      intervalMs: 1000,
    });

  const { mutateAsync } = useMutation({
    mutationFn: (payload: { provider: string; reference: string }) =>
      confirmPayment(payload),
    onSuccess: (response) => {
      if (response?.isPending) {
        // Alert.alert("Payment Status", "Payment is still pending...");
        return;
      }
      router.push({
        pathname: ApplicationRoutes.PAYEMENTS.SUCCESS,
        params: {
          paymentType: paymentType,
          reference: reference,
          appointmentId: response?.appointmentId,
          transactionId: response?.transactionId,
        },
      });
    },
    onError: (error: any) => {
      setCountError(countError + 1);
      Alert.alert(
        "Payment Error",
        error?.response?.data?.message ||
          "Failed to confirm payment. Please try again.",
      );
      if (countError < 3) {
        return;
      }
      router.push({
        pathname: ApplicationRoutes.PAYEMENTS.FAILED_PAYMENT,
        params: {
          errorMessage:
            error?.response?.data?.message ||
            "Failed to confirm payment. Please try again.",
        },
      });
    },
  });

  const verifyPayment = async () => {
    if (!reference) {
      Alert.alert(
        "Payment Error",
        "Missing payment information. Please try again.",
      );
      router.push(ApplicationRoutes.PAYEMENTS.FAILED_PAYMENT);
      return;
    }

    try {
      setIsPending(true);
      await mutateAsync({
        provider: "paystack",
        reference: reference as string,
      });
      if (count <= 1) {
        resetCountdown();
        // return;
      }
      startCountdown();
    } catch (error) {
      console.error("Error in payment verification:", error);
      throw error;
    } finally {
      setIsPending(false);
    }
  };
  useEffect(() => {
    verifyPayment();
  }, [reference]);

  useEffect(() => {
    if (count / 2 >= 1) return;
    verifyPayment();
  }, [count]);

  if (isPending) {
    return (
      <CustomSafeArea>
        <FullScreenLoader
          heading=""
          size="small"
          hideLoadingText
          loadingText=""
        />
      </CustomSafeArea>
    );
  }

  return (
    <CustomSafeArea>
      <EmptyFallback
        iconName={"credit-card"}
        title={
          count > 1
            ? `Verifying Payment Status...`
            : "Payment is still pending..."
        }
        message={" "}
        messageStyle={{ fontSize: 15 }}
        onPress={verifyPayment}
        buttonText={count / 2 > 1 ? ` ${count}` : "Confirm payment"}
      />
      <ThemedView style={{ padding: "20%" }}>
        <Button onPress={() => setShowPay(true)} variant={"secondary"}>
          Make Payment
        </Button>
      </ThemedView>
      <Modal
        animationType={"slide"}
        visible={showPay}
        onDismiss={() => setShowPay(false)}
      >
        <PaymentModal
          onClose={() => setShowPay(false)}
          onSuccess={verifyPayment}
        />
      </Modal>
    </CustomSafeArea>
  );
};

export default VerifyPaymentScreen;
