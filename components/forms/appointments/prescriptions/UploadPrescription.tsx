import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "@/components/global/Inputs/TextInput";
import Button from "@/components/global/Button";
import useToast from "@/hooks/useToast";
import { UploadPrescriptionSchema } from "@/schemas/appointments/upload-prescription";
import AddMore from "@/components/global/AddMore";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import ApplicationRoutes from "@/config/routes";

const UploadPrescriptionForm = () => {
  const { showSuccessToast } = useToast();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(UploadPrescriptionSchema),
    defaultValues: {
      medicationName: "",
      dosage: "",
      refillDetail: "",
    },
  });

  const onSubmit: SubmitHandler<
    z.infer<typeof UploadPrescriptionSchema>
  > = async (payload) => {
    showSuccessToast(
      "Success!",
      "Your medication has been uploaded successfully."
    );

    router.push(ApplicationRoutes.PRESCRIPTIONS.MY_PRESCRIPTIONS);

    reset();
  };

  return (
    <View>
      <Text style={styles.topText}>
        Keep your prescriptions safe and accessible with a quick upload
      </Text>
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Medication Name"
            name="medicationName"
            placeholder="Enter Medication Name"
            showIcon="user"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.medicationName?.message}
          />
        )}
        name="medicationName"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Dosage Schedule"
            name="dosage"
            showIcon="user"
            placeholder="eg 1 morning, 1 evening"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.dosage?.message}
          />
        )}
        name="dosage"
      />

      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Refill Details"
            name="refillDetail"
            showIcon="user"
            placeholder="Input refill details"
            onChangeText={field.onChange}
            error={errors?.refillDetail?.message}
          />
        )}
        name="refillDetail"
      />
      <View style={styles.addMoreContainer}>
        <AddMore onPress={() => console.log("hello world")} />
      </View>

      <Button
        text="Add Medication"
        onPress={handleSubmit(onSubmit)}
        extraStyles={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  topText: {
    color: Colors.GREEN.ELEVEN,
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    marginVertical: 60,
  },
  addMoreContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 5,
  },
});

export default UploadPrescriptionForm;
