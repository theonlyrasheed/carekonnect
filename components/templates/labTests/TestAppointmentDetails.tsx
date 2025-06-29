import { StyleSheet, View, Linking } from "react-native";
import React, { useState } from "react";
import DetailsLayout from "@/components/global/DetailsLayout";
import Button from "@/components/global/Button";
import { Href, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { triggerPayment } from "@/services/payment.service";
import { objectToLabelValueArray } from "@/utils/general";
import { ILabAppointment } from "@/interfaces/laboratory";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ILabTestPayment } from "@/interfaces/payment";
import { dateAndTimeStringToISODate } from "@/utils/date";
import Toast from "react-native-toast-message";
import toast from "@/libs/toast";
import { ICartPayload } from "@/interfaces/cart";
import { addToCart } from "@/services/cart.service";

const TestAppointmentDetailsTemplate = ({
  testId,
  testDetails,
}: {
  testId: string;
  testDetails: ILabAppointment;
}) => {
  // console.log("testId: ",testId)
  const queryClient = useQueryClient();
  Reflect.deleteProperty(testDetails as object, "testId");
  const [loading, setLoading] = useState(false);
  const [canConfirm, setCanConfirm] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [adding, setAdding] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [showButtons, setShowButtons] = useState<boolean>(true);
  const [showGoHome, setShowGoHome] = useState<boolean>(false);

  const handleTriggerPayment = async () => {
    router.push({
      pathname: ApplicationRoutes.LAB_TESTS.MAKE_PAYMENT,
      params: {
        id: testId as string,
        testDetails: JSON.stringify(testDetails),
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
    router.push(
      ApplicationRoutes.LAB_TESTS.CHECKOUT.CONFIRM_PAYMENT.replace(
        "[reference]",
        reference as string
      ) as Href
    );
  };

  const testCartMutation = useMutation({
    mutationKey: ["test-cart"],
    mutationFn: (payload: ICartPayload) => {
      const res = addToCart(payload);
      return res;
    },
    onSuccess: (res: any) => {
      if (res && res?.items) {
        toast.success("Test added to cart");
        queryClient.invalidateQueries({ queryKey: ["test-cart"] });
        setAdding(false);
        setShowButtons(false);
        setShowGoHome(true);
        router.dismissTo(ApplicationRoutes.LABS.INDEX);
        return;
      }

      toast.error("Failed to add test to cart");
      setAdding(false);
    },
    onError: (err: any) => {
      console.log("err: ", err);
      toast.error(err?.message);
      setAdding(false);
    },
  });

  const handleAddTestToCart = () => {
    setAdding(true);
    testCartMutation.mutate({
      laboratoryTestId: testId as string,
      quantity: 1,
      mode: testDetails?.homeAddress ? "home" : "lab",
      appointmentAt: dateAndTimeStringToISODate(
        `${testDetails?.date}, ${testDetails?.time}`
      ),
    });
  };
  return (
    <View style={styles.container}>
      <DetailsLayout items={objectToLabelValueArray(testDetails)} />
      <View style={styles.buttonsContainer}>
        {showButtons && (
          <>
            <Button
              text="Add To Cart"
              onPress={handleAddTestToCart}
              loading={adding}
              disabled={adding}
            />

            <Button
              text="Pay Now"
              onPress={handleTriggerPayment}
              loading={loading}
              disabled={loading}
            />

            <Button
              text="Confirm Payment"
              onPress={handleConfirmPayment}
              loading={confirming}
              disabled={!canConfirm || confirming}
            />
          </>
        )}

        {showGoHome && (
          <Button text="Go home" onPress={() => router.dismissAll()} />
        )}

        <Button
          text="Edit Lab Appointment"
          variant="secondary"
          onPress={() => router.back()}
        />
      </View>
    </View>
  );
};

export default TestAppointmentDetailsTemplate;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
    gap: 50,
    paddingBottom: 300,
  },
  buttonsContainer: {
    gap: 20,
  },
});
