import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import React, { useState } from "react";
import PaymentMethod from "@/components/organisms/payment/PaymentMethod";
import Button from "@/components/global/Button";
import { paymentOptions } from "@/store/payment/methods";
import { Image } from "expo-image";
import { IPaymentOptions, IPaymentType } from "@/interfaces/payment";
import { RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import { usePayment } from "@/hooks/usePayment";
import useToast from "@/hooks/useToast";

const CreditCardImage = require("@/assets/images/payment/payment-card.png");

interface IPaymentConfig {
  type: IPaymentType;
  entityId: string;
  payload?: Record<string, any>;
}

type PaymentMethodTemplateProps = {
  paymentConfig: IPaymentConfig;
  // Navigation Configuration
  navigationOptions?: {
    creditCard?: RelativePathString;
    hmo?: RelativePathString;
    internetBanking?: RelativePathString;
    paystack?: RelativePathString;
  };
};

const PaymentMethodsNew = ({
  paymentConfig,
  navigationOptions,
}: PaymentMethodTemplateProps) => {
  const [selectedMethod, setSelectedMethod] =
    useState<IPaymentOptions>("paystack");

  const { showToast } = useToast();

  const { initiatePayment, isPending } = usePayment({
    paymentType: paymentConfig.type,
    entityId: paymentConfig.entityId,
    payload: paymentConfig.payload
  });

  const handleSelect = (method: IPaymentOptions) => {
    setSelectedMethod(method);
  };

  const handleNextAction = async () => {
    switch (selectedMethod) {
      case "paystack":
        try {
          await initiatePayment();
        } catch (error) {
          console.error("Payment initiation failed:", error);
        }
        break;

      case "wallet":
        showToast("error", "Wallet payment is not available yet");
        // router.push({
        //   pathname:
        //     navigationOptions?.creditCard ??
        //     ApplicationRoutes.PAYEMENTS.CONFIRM_PAYMENT_LOADING,
        //   params: { id: paymentConfig.entityId },
        // });
        break;

      case "hmo_provider":
        showToast("error", "HMO payment is not available yet");
        // router.push({
        //   pathname:
        //     navigationOptions?.hmo ?? ApplicationRoutes.PAYEMENTS.HMO_PAYMENT,
        //   params: { id: paymentConfig.entityId },
        // });
        break;
    }
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <Image
        source={CreditCardImage}
        contentFit="contain"
        style={styles.image}
        transition={1000}
      />

      <View style={styles.cardsContainer}>
        {paymentOptions.map((option, index) => (
          <PaymentMethod
            key={index}
            title={option.title}
            description={option.description}
            description2={option.description2}
            svg={
              option.pathFill ? (
                <option.svg pathFill={option.pathFill} />
              ) : (
                <option.svg />
              )
            }
            isSelected={selectedMethod === option.value}
            onSelect={() => handleSelect(option.value as IPaymentOptions)}
            wrapperStyles={styles.cardOption}
          />
        ))}
      </View>

      <Button
        text={isPending ? "Processing..." : "Next"}
        onPress={handleNextAction}
        disabled={isPending}
      />

      <View style={{ padding: 100 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    paddingBottom: 400,
    paddingTop: 32,
  },
  cardOption: {
    marginBottom: 20,
  },
  cardsContainer: {
    marginBottom: 36,
  },
  image: {
    width: "100%",
    height: 500,
    objectFit: "cover",
    marginBottom: 16,
  },
});

export default PaymentMethodsNew;
