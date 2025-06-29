import { View, Text, StyleSheet } from "react-native";
import React, { useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import useToast from "@/hooks/useToast";
import { z } from "zod";
import { UpdateVitalsSchema } from "@/schemas/settings/update-vitals";
import Input from "@/components/global/Inputs/TextInput";
import Button from "@/components/global/Button";
import {
  createVitalsApi,
  fetchAllVitals,
  IVitalsPayload,
  updateVitalsApi,
} from "@/services/vitals.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { extractServerErrorMessage } from "@/utils/general";
import SelectInput from "@/components/global/Inputs/SelectInput";

const UpdateVitalsForm = () => {
  const { showSuccessToast, showErrorToast } = useToast();
  const [format, setFormat] = useState<"create" | "update">("create");
  const [vitalId, setVitalId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const vitalsApi = useQuery({ queryKey: ["vitals"], queryFn: fetchAllVitals });
  const mutation = useMutation({
    mutationFn: format === "update" ? updateVitalsApi : createVitalsApi,
    onSuccess: async (data) => {
      queryClient.invalidateQueries({ queryKey: ["vitals"] });
      showSuccessToast("Success!", "Vitals updated successfully.");
    },
    onError: (error: any) => {
      showErrorToast(
        "Error!",
        extractServerErrorMessage(error) || "An error occurred."
      );
    },
  });

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    resolver: zodResolver(UpdateVitalsSchema),
    defaultValues: {
      systolicBp: "",
      diastolicBp: "",
      heartRate: "",
      weight: "",
      weightUnit: "",
      height: "",
      heightUnit: "",
      temperature: "",
    },
  });

  React.useEffect(() => {
    if (!vitalsApi?.data?.length || !Array.isArray(vitalsApi?.data)) {
      setFormat("create");
      return;
    }
    setFormat("update");
    const latestVitals = vitalsApi?.data?.slice(-1)?.[0];
    setVitalId(latestVitals?.id);

    const systolicBp = latestVitals?.bloodPressure?.split("/")?.[0];
    const diastolicBp = latestVitals?.bloodPressure?.split("/")?.[1];

    setValue("systolicBp", systolicBp);
    setValue("diastolicBp", diastolicBp);
    setValue("heartRate", String(latestVitals?.heartRate) || "");
    setValue("weight", String(latestVitals?.weight) || "");
    setValue("weightUnit", String(latestVitals?.weightUnit) || "");
    setValue("height", String(latestVitals?.height) || "");
    setValue("heightUnit", String(latestVitals?.heightUnit) || "");
    setValue("temperature", String(latestVitals?.temperature) || "");
  }, [vitalsApi.data]);

  const onSubmit: SubmitHandler<z.infer<typeof UpdateVitalsSchema>> = async (
    payload
  ) => {
    const formattedPayload: IVitalsPayload = {
      bloodPressure: `${payload.systolicBp}/${payload.diastolicBp}`,
      heartRate: Number(payload.heartRate),
      temperature: Number(payload.temperature),
      weight: Number(payload.weight),
      weightUnit: payload.weightUnit,
      height: Number(payload.height),
      heightUnit: payload.heightUnit,
      vitalId: vitalId || "",
      oxygenSaturation: 0,
      respiratoryRate: 0,
      notes: "No notes",
      meta: { any: 0 },
    };
    mutation.mutate(formattedPayload);
  };

  return (
    <>
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Blood Pressure (Systolic)"
            name="systolicBp"
            keyboardType="decimal-pad"
            placeholder="eg 120mmHg"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.systolicBp?.message}
            showIcon="heart-dislike-circle-sharp"
          />
        )}
        name="systolicBp"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Blood Pressure (Diastolic)"
            name="diastolicBp"
            keyboardType="decimal-pad"
            placeholder="eg 80mmHg"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.diastolicBp?.message}
            showIcon="heart-dislike-circle-outline"
          />
        )}
        name="diastolicBp"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Heart Rate"
            name="heartRate"
            keyboardType="decimal-pad"
            placeholder="eg 80bpm"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.heartRate?.message}
            showIcon="heart-outline"
          />
        )}
        name="heartRate"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Weight"
            placeholder="eg 70"
            keyboardType="decimal-pad"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.weight?.message}
            showIcon="scale"
          />
        )}
        name="weight"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <SelectInput
            {...field}
            label="Weight Unit"
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.weight?.message}
            options={[
              { label: "KG", value: "kg" },
              { label: "Pounds", value: "lbs" },
            ]}
            placeholder="Select a weight unit"
            beforeIcon="scale-outline"
            onSelect={(value: string | number) => {
              field.onChange(value);
            }}
          />
        )}
        name="weightUnit"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Height"
            name="height"
            placeholder="eg 70"
            keyboardType="decimal-pad"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.weight?.message}
            showIcon="body"
          />
        )}
        name="height"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <SelectInput
            {...field}
            label="Height Unit"
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.weight?.message}
            options={[
              { label: "Feet", value: "ft" },
              { label: "Inches", value: "in" },
              { label: "Meters", value: "m" },
              { label: "Centimeter", value: "cm" },
            ]}
            placeholder="Select a height unit"
            beforeIcon="body-outline"
            onSelect={(value: string | number) => {
              field.onChange(value);
            }}
          />
        )}
        name="heightUnit"
      />

      <Controller
        control={control}
        render={({ field }) => (
          <Input
            {...field}
            label="Temperature"
            name="temperature"
            placeholder="eg 37.5°C"
            keyboardType="decimal-pad"
            onChangeText={field.onChange}
            containerViewStyle={{ marginBottom: 20 }}
            showIcon="bonfire-outline"
            error={errors?.temperature?.message}
          />
        )}
        name="temperature"
      />

      <Button
        onPress={handleSubmit(onSubmit)}
        text="Update Vitals"
        extraStyles={styles.button}
        loading={mutation.isPending}
      />
    </>
  );
};

export default UpdateVitalsForm;

const styles = StyleSheet.create({
  button: {
    marginBottom: 60,
    marginTop: "50%",
  },
});
