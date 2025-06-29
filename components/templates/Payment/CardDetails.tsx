import { View, Text, StyleSheet } from "react-native";
import React, { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CardDetailsSchema } from "@/schemas/payment.ts/card-details";
import Input from "@/components/global/Inputs/TextInput";
import { z } from "zod";
import useToast from "@/hooks/useToast";
import Button from "@/components/global/Button";
import Checkbox from "@/components/global/Inputs/Checkbox";
import { Colors } from "@/constants/Colors";
import { RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import FormWrapper from "@/components/atoms/FormWrapper";

const CardDetailsTemplate = ({
    nextUrl
}: {
    nextUrl?: RelativePathString | null
}) => {
  const { showSuccessToast } = useToast();
  const [asDefault, setAsDefault] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(CardDetailsSchema),
    defaultValues: {
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      cardName: "",
    },
  });

  const toggleDefaultProvider = () => {
    setAsDefault(!asDefault);
  };

  const onSubmit: SubmitHandler<z.infer<typeof CardDetailsSchema>> = async (
    payload
  ) => {
    console.log(payload);
    showSuccessToast("Success!", "Your card details have been saved.");
    // reset();
    router.push(nextUrl as RelativePathString);
  };

  return (
    <FormWrapper>
        <View style={styles.container}>
        <Text style={styles.heading}>Kindly enter your card details</Text>
        <Controller
            control={control}
            render={({ field }) => (
                <Input
                {...field}
                label="Cardholder Name"
                name="name"
                type="text"
                onChangeText={field.onChange}
                containerViewStyle={styles.input}
                error={errors.cardName && errors.cardName.message}
                hideIcon
                />
            )}
            name="cardName"
            />

        <Controller
            control={control}
            render={({ field }) => (
                <Input
                {...field}
                label="Card Number"
                name="cardNumber"
                type="number"
                onChangeText={field.onChange}
                containerViewStyle={styles.input}
                error={errors.cardNumber && errors.cardNumber.message}
                hideIcon
                />
            )}
            name="cardNumber"
        />

        <View style={styles.flexed}>
            <Controller
            control={control}
            render={({ field }) => (
                <Input
                {...field}
                label="Expiry Date"
                name="expiryDate"
                type="number"
                onChangeText={field.onChange}
                containerViewStyle={styles.flexInput}
                error={errors.expiryDate && errors.expiryDate.message}
                hideIcon
                />
                )}
            name="expiryDate"
            />

            <Controller
            control={control}
            render={({ field }) => (
                <Input
                {...field}
                label="CVV"
                name="cvv"
                type="number"
                onChangeText={field.onChange}
                containerViewStyle={styles.flexInput}
                error={errors.cvv && errors.cvv.message}
                hideIcon
                />
            )}
            name="cvv"
            />
        </View>
        <View style={styles.checkboxContainer}>
            <Checkbox
            label="Set as your default card"
            action={toggleDefaultProvider}
            isChecked={asDefault}
            />
        </View>
        <Button
            text="Make Payment"
            onPress={handleSubmit(onSubmit)}
            extraStyles={styles.button}
            />
        </View>
    </FormWrapper>
  );
};

export default CardDetailsTemplate;

const styles = StyleSheet.create({
  container: {},
  heading: {
    fontSize: 14,
    marginBottom: 20,
    color: Colors.OTHERS.USMC_GREEN,
  },
  input: {
    marginBottom: 20,
  },
  flexed: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  flexInput: {
    flex: 1,
    marginRight: 10,
  },
  checkboxContainer: {
    marginBottom: 30,
  },
  button: {
    alignSelf: "center",
    width: "100%",
  },
});
