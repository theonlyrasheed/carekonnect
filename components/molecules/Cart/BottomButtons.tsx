import { StyleSheet, View, Linking } from "react-native";
import React, { Dispatch, SetStateAction, useState } from "react";
import Button from "@/components/global/Button";
import { Href, RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { triggerPayment, confirmPayment } from "@/services/payment.service";
import Toast from "react-native-toast-message";
import { ILabTestPayment } from "@/interfaces/payment";
import toast from "@/libs/toast";

export const BottomButtonsForMedicineCart = () => {
  return (
    <View style={styles.container}>
      <Button
        text="Go to checkout"
        onPress={() =>
          router.push(
            ApplicationRoutes.CART.CHECKOUT.MEDICINE
              .CHECKOUT_DETAILS as RelativePathString
          )
        }
      />

      <Button
        text="Add More to Cart"
        variant="secondary"
        onPress={() =>
          router.push(
            ApplicationRoutes.PRESCRIPTIONS
              .PRESCRIPTIONS_TO_BUY as RelativePathString
          )
        }
      />
    </View>
  );
};

export const BottomButtonsForTestCart = ({
  payload,
  subTotal,
}: {
  payload: ILabTestPayment;
  subTotal: number;
}) => {
  console.log("payload: ", payload)
  const [loading, setLoading] = useState(false);
  const [canConfirm, setCanConfirm] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const checkout = async () => {
    router.push({
      pathname: ApplicationRoutes.CART.CHECKOUT.TEST.PAYMENT_METHOD,
      params: {
        id: payload?.cartId as string,
        testDetails: JSON.stringify(payload),
      },
    });
    return;
  };

  const handleConfirmPayment = async () => {
    setConfirming(true);
    if (!reference) {
      toast.error("Payment reference is unavailable");
      return;
    }

    router.push({
      pathname: ApplicationRoutes.CART.CHECKOUT.TEST.CONFIRM_PAYMENT_LOADING,
      params: { subTotal, reference },
    });
  };
  return (
    <View style={styles.container}>
      {/* <Button
      text='Select Payment Method'
      onPress={() => router.push(ApplicationRoutes.CART.CHECKOUT.TEST.PAYMENT_METHOD as RelativePathString)}
      /> */}

      <Button
        text="Make Payment"
        onPress={checkout}
        loading={loading}
        disabled={loading}
      />

      <Button
        text="Confirm Payment"
        onPress={handleConfirmPayment}
        loading={confirming}
        disabled={!canConfirm || confirming}
      />

      <Button
        text="Book New Appointment"
        variant="secondary"
        onPress={() =>
          router.push(
            ApplicationRoutes.LAB_TESTS.TESTS_TO_TAKE as RelativePathString
          )
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 16,
    justifyContent: "flex-start",
  },
});
