import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import PaymentMethod from "@/components/organisms/payment/PaymentMethod";
import Button from "@/components/global/Button";
import { MaterialIcons } from "@expo/vector-icons";
import { paymentOptions } from "@/store/payment/methods";
import { Image } from "expo-image";
import { IPaymentOptions } from "@/interfaces/payment";
import { RelativePathString, router, useLocalSearchParams } from "expo-router";
import ApplicationRoutes from "@/config/routes";
const CreditCardImage = require("@/assets/images/payment/payment-card.png");

type PaymentMethodTemplateProps = {
  ifSelectedCreditCardNextUrl?: RelativePathString | null;
  ifSelectedHMONextUrl?: RelativePathString | null;
  ifSelectedInternetBankingNextUrl?: RelativePathString | null;
  ifSelectedPaystackNextUrl?: RelativePathString | null;
};

// This component is used for selecting payment method for the different modules of the app
//  You can pass dynamic urls to navigate to depending on the payment method selected
const PaymentMethodTemplate = ({
  ifSelectedCreditCardNextUrl,
  ifSelectedHMONextUrl,
  ifSelectedInternetBankingNextUrl,
  ifSelectedPaystackNextUrl,
}: PaymentMethodTemplateProps) => {
  const [selectedMethod, setSelectedMethod] =
    useState<IPaymentOptions>("credit_card");

  const { appointmentId } = useLocalSearchParams();

  const handleSelect = (method: IPaymentOptions) => {
    setSelectedMethod(method);
    console.log("Selected Method: ", method);
  };

  const onGoToNext = () => {
    switch (selectedMethod) {
      case "credit_card":
        console.log("Credit Card");
        router.push({
          pathname:
            ifSelectedCreditCardNextUrl ??
            ApplicationRoutes.PAYEMENTS.CONFIRM_PAYMENT_LOADING,
          params: { appointmentId },
        });
        break;
      case "hmo_provider":
        console.log("HMO Provider");
        router.push({
          pathname:
            ifSelectedHMONextUrl ?? ApplicationRoutes.PAYEMENTS.HMO_PAYMENT,
          params: { appointmentId },
        });
        break;
      case "internet_banking":
        console.log("Internet Banking");
        router.push({
          pathname:
            ifSelectedInternetBankingNextUrl ??
            ApplicationRoutes.PAYEMENTS.CONFIRM_PAYMENT_LOADING,
        });
        break;
      case "paystack":
        console.log("Paystack");
        router.push({
          pathname:
            ifSelectedPaystackNextUrl ??
            ApplicationRoutes.PAYEMENTS.CONFIRM_PAYMENT_LOADING,
        });
        break;
      default:
        console.log("No payment method selected");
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

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
        }}
      >
        <TouchableOpacity
          onPress={() => router.push(ApplicationRoutes.PAYEMENTS.ADD_CARD)}
        >
          <View style={styles.addCard}>
            <MaterialIcons name="add" size={24} color="black" />
            <Text>Add New Card</Text>
          </View>
        </TouchableOpacity>
      </View>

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

      <Button text="Next" onPress={onGoToNext} />
      <View style={{ padding: 100 }} />
    </ScrollView>
  );
};

export default PaymentMethodTemplate;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    paddingBottom: 400,
    paddingTop: 32,
  },
  details: {
    backgroundColor: "#F5F5F5",
  },
  cardOption: {
    marginBottom: 20,
  },
  addCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
    backgroundColor: "#BBEBEC",
    borderRadius: 100,
    paddingVertical: 10,
    paddingHorizontal: 60,
  },
  cardsContainer: {
    marginBottom: 36,
  },
  image: {
    width: "100%",
    height: 500,
    objectFit: "cover",
  },
  //   button: {
  //     marginTop: "90%",
  //   },
});
