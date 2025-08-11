import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SelectInput from "@/components/global/Inputs/SelectInput";
import Input from "@/components/global/Inputs/TextInput";
import { Pressable } from "react-native";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import MultilineTextInput from "@/components/global/Inputs/MultilineTextInput";
import Button from "@/components/global/Button";
import { useMutation } from "@tanstack/react-query";
import { addPrescription } from "@/services/prescriptions.service";
import { IAppointmentApi } from "@/interfaces/doctors";
import { useUser } from "@/hooks/useUser";
import { router } from "expo-router";
import { APP_ROUTES } from "@/config/routes";

const PrescriptionSchema = z.object({
  drugName: z.string().min(2).max(100),
  dosage: z.string().min(2).max(100),
  quantity: z.string().min(1).max(10),
  duration: z.string().min(1).max(10),
  frequency: z.string().min(1).max(100),
  notes: z.string().max(500).optional(),
});

const medications = [
  {
    label: "Paracetamol",
    value: "paracetamol",
  },
  {
    label: "Ibuprofen",
    value: "ibuprofen",
  },
  {
    label: "Amoxicillin",
    value: "amoxicillin",
  },
];

interface Props {
  appointmentId: string;
}

const CreatePrescriptionForm = (props: Props) => {
  const { user } = useUser();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    setError,
  } = useForm({
    resolver: zodResolver(PrescriptionSchema),
    defaultValues: {
      drugName: "",
      dosage: "",
      quantity: "",
      duration: "",
      notes: "",
      frequency: "",
    },
  });

  const mutation = useMutation({
    mutationFn: addPrescription,
    onSuccess: async () => {
      // Navigation is handled per-call to access the latest form values
    },
    onError: (error) => {
      console.log("error", error);
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof PrescriptionSchema>> = (
    formpayload
  ) => {
    const payload: any = {
      userId: user?.id as string,
      appointmentId: props.appointmentId as string,
      name: formpayload.drugName,
      //   form: "tablet",
      dose: formpayload.dosage,
      frequency: formpayload.frequency,
      quantity: Number(formpayload?.quantity || 0),
      duration: formpayload.duration,
      notes: formpayload?.notes?.trim() ? formpayload?.notes.trim() : undefined,
    };

    mutation.mutate(payload, {
      onSuccess: () => {
        router.push({
          pathname: APP_ROUTES.PRESCRIPTIONS.PREVIEW,
          params: {
            id: props.appointmentId,
            drugName: formpayload.drugName,
            dosage: formpayload.dosage,
            quantity: formpayload.quantity,
            duration: formpayload.duration,
            frequency: formpayload.frequency,
            notes: formpayload.notes ?? "",
          },
        });
      },
    });
  };

  return (
    <View>
      <Controller
        control={control}
        render={({ field }) => (
          <SelectInput
            {...field}
            label="Drug Name"
            options={medications}
            onSelect={(value) => {
              field.onChange(value);
            }}
            placeholder="eg Amoxicillin"
            value={field.value}
            containerViewStyle={{ marginBottom: 20 }}
            error={errors?.drugName?.message}
          />
        )}
        name="drugName"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            label="Dosage"
            placeholder="eg 500mg"
            name="dosage"
            value={field.value}
            onChangeText={field.onChange}
            hideIcon
            returnKeyType="next"
            containerViewStyle={{
              marginBottom: 20,
            }}
          />
        )}
        name="dosage"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            label="Frequency"
            placeholder="eg Twice daily"
            name="frequency"
            value={field.value}
            onChangeText={field.onChange}
            hideIcon
            returnKeyType="next"
            containerViewStyle={{
              marginBottom: 20,
            }}
          />
        )}
        name="frequency"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            label="Duration"
            placeholder="eg 7 days"
            name="duration"
            value={field.value}
            onChangeText={field.onChange}
            hideIcon
            returnKeyType="next"
            containerViewStyle={{
              marginBottom: 20,
            }}
          />
        )}
        name="duration"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <Input
            label="Quantity"
            placeholder="eg 1"
            name="quantity"
            keyboardType="number-pad"
            value={field.value}
            onChangeText={field.onChange}
            hideIcon
            returnKeyType="done"
            containerViewStyle={{
              marginBottom: 20,
            }}
          />
        )}
        name="quantity"
      />
      <Controller
        control={control}
        render={({ field }) => (
          <MultilineTextInput
            label="Add Notes"
            labelInside
            value={field.value}
            placeholder="Take after meals"
            onChangeText={field.onChange}
          />
        )}
        name="notes"
      />
      <Pressable
        style={styles.addMoreRow}
        onPress={() => {
          /* todo: support multiple entries */
        }}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <View style={styles.addMoreCircle}>
          <Text style={styles.addMorePlus}>＋</Text>
        </View>
        <Text style={styles.addMoreText}>Add More</Text>
      </Pressable>

      <Button
        text={mutation.isPending ? "Saving..." : "Next"}
        onPress={handleSubmit(onSubmit)}
        disabled={mutation.isPending}
        extraStyles={{
          marginTop: 40,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  addMoreRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 0,
    marginTop: 12,
    marginBottom: 12,
  },
  addMoreCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.GREEN.ELEVEN,
    alignItems: "center",
    justifyContent: "center",
  },
  addMorePlus: {
    color: Colors.OTHERS.WHITE,
    fontSize: 18,
    fontWeight: "700",
    lineHeight: 22,
  },
  addMoreText: {
    ...TextStyles.BODY.SM,
    color: Colors.GREEN.ELEVEN,
    fontWeight: "600",
  },
});

export default CreatePrescriptionForm;
