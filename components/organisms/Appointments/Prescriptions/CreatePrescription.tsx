import { View, Text, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { Controller, useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SelectInput from "@/components/global/Inputs/SelectInput";
import Input from "@/components/global/Inputs/TextInput";
import { Pressable } from "react-native";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import MultilineTextInput from "@/components/global/Inputs/MultilineTextInput";
import Button from "@/components/global/Button";
import { router } from "expo-router";
import useToast from "@/hooks/useToast";
import { APP_ROUTES } from "@/config/routes";
import Spacer from "@/components/global/Spacer";

const PrescriptionSchema = z.object({
  drugName: z.string().min(2).max(100),
  dosage: z.string().min(2).max(100),
  quantity: z.string().min(1).max(10),
  duration: z.string().min(1).max(10),
  form: z.string().min(1).max(100),
  frequency: z.string().min(1).max(100),
  notes: z.string().max(3000).optional(),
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

const defaultPrescription = {
  drugName: "",
  dosage: "",
  quantity: "",
  duration: "",
  notes: "",
  frequency: "",
  form: "",
};

const CreatePrescriptionForm = (props: Props) => {
  const {
    control,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(
      z.object({ prescriptions: z.array(PrescriptionSchema) })
    ),
    defaultValues: {
      prescriptions: [{ ...defaultPrescription }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "prescriptions",
  });
  const { showErrorToast } = useToast();

  const onSubmit = (data: { prescriptions: Array<any> }) => {
    console.log("Submitting prescriptions:", data.prescriptions);
    router.push({
      pathname: APP_ROUTES.PRESCRIPTIONS.PREVIEW,
      params: {
        id: props.appointmentId,
        prescriptions: JSON.stringify(data.prescriptions),
      },
    });
  };

  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 40 }}
      keyboardShouldPersistTaps="handled"
    >
      <Spacer space={32} />
      <View>
        {fields.map((item, idx) => (
          <View
            key={item.id}
            style={{
              marginBottom: 32,
              borderBottomWidth: fields.length > 1 ? 1 : 0,
              borderColor: "#eee",
              paddingBottom: 16,
            }}
          >
            <Controller
              control={control}
              name={`prescriptions.${idx}.drugName`}
              render={({ field }) => (
                <Input
                  label="Drug Name"
                  onChangeText={field.onChange}
                  name="drugName"
                  placeholder="eg Amoxicillin"
                  hideIcon
                  returnKeyType="next"
                  value={field.value}
                  containerViewStyle={{ marginBottom: 20 }}
                  error={errors?.prescriptions?.[idx]?.drugName?.message}
                />
              )}
            />
            <Controller
              control={control}
              name={`prescriptions.${idx}.dosage`}
              render={({ field }) => (
                <Input
                  label="Dosage"
                  placeholder="eg 500mg"
                  name="dosage"
                  value={field.value}
                  onChangeText={field.onChange}
                  hideIcon
                  returnKeyType="next"
                  containerViewStyle={{ marginBottom: 20 }}
                />
              )}
            />
            <Controller
              control={control}
              name={`prescriptions.${idx}.frequency`}
              render={({ field }) => (
                <Input
                  label="Frequency"
                  placeholder="eg Twice daily"
                  name="frequency"
                  value={field.value}
                  onChangeText={field.onChange}
                  hideIcon
                  returnKeyType="next"
                  containerViewStyle={{ marginBottom: 20 }}
                />
              )}
            />
            <Controller
              control={control}
              name={`prescriptions.${idx}.duration`}
              render={({ field }) => (
                <Input
                  label="Duration"
                  placeholder="eg 7 days"
                  name="duration"
                  value={field.value}
                  onChangeText={field.onChange}
                  hideIcon
                  returnKeyType="next"
                  containerViewStyle={{ marginBottom: 20 }}
                />
              )}
            />
            <Controller
              control={control}
              name={`prescriptions.${idx}.form`}
              render={({ field }) => (
                <Input
                  label="Form"
                  placeholder="eg tablet"
                  name="form"
                  value={field.value}
                  onChangeText={field.onChange}
                  hideIcon
                  returnKeyType="next"
                  containerViewStyle={{ marginBottom: 20 }}
                />
              )}
            />
            <Controller
              control={control}
              name={`prescriptions.${idx}.quantity`}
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
                  containerViewStyle={{ marginBottom: 20 }}
                />
              )}
            />
            <Controller
              control={control}
              name={`prescriptions.${idx}.notes`}
              render={({ field }) => (
                <MultilineTextInput
                  label="Add Notes"
                  labelInside
                  value={field.value}
                  placeholder="Take after meals"
                  onChangeText={field.onChange}
                />
              )}
            />
            {fields.length > 1 && (
              <Pressable
                onPress={() => remove(idx)}
                style={{ alignSelf: "flex-end", marginTop: 8 }}
              >
                <Text style={{ color: Colors.RED.SEVEN, fontWeight: "600" }}>
                  Remove
                </Text>
              </Pressable>
            )}
          </View>
        ))}
        <Pressable
          style={styles.addMoreRow}
          onPress={async () => {
            const isValid = await trigger();
            if (!isValid) {
              showErrorToast(
                "Incomplete form",
                "Please complete all fields before adding another prescription."
              );
              return;
            }
            append({ ...defaultPrescription });
          }}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <View style={styles.addMoreCircle}>
            <Text style={styles.addMorePlus}>＋</Text>
          </View>
          <Text style={styles.addMoreText}>Add More</Text>
        </Pressable>
        <Button
          text="Next"
          onPress={handleSubmit(onSubmit)}
          extraStyles={{ marginTop: 40 }}
        />
      </View>
    </ScrollView>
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
