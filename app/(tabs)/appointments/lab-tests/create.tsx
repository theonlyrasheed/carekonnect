import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import MultilineTextInput from "@/components/global/Inputs/MultilineTextInput";
import Button from "@/components/global/Button";
import { useLocalSearchParams, router } from "expo-router";
import { useMutation } from "@tanstack/react-query";
import useToast from "@/hooks/useToast";
import { createPrescriptionAndTests } from "../../../../services/labs.service";
import Spacer from "@/components/global/Spacer";
import { Controller, useFieldArray, useForm } from "react-hook-form";

type FollowUp = "online" | "physical" | "";
type TestRow = { name: string; category: string; comment?: string };
type FormValues = {
  followUp: FollowUp;
  tests: TestRow[];
};

export default function CreateLabTestsScreen() {
  const { appointmentId, userId } = useLocalSearchParams();
  const { showErrorToast, showSuccessToast } = useToast();

  const { control, handleSubmit, setValue, getValues } = useForm<FormValues>({
    defaultValues: {
      followUp: "",
      tests: [{ name: "", category: "", comment: "" }],
    },
    mode: "onSubmit",
  });

  const { fields, append, remove } = useFieldArray({ control, name: "tests" });

  const mutation = useMutation({
    mutationFn: createPrescriptionAndTests,
    onSuccess: () => {
      showSuccessToast("Added", "Lab tests submitted successfully.");
      router.back();
    },
    onError: (err) => {
      console.error("Error creating tests:", err);
      showErrorToast("Error", "Unable to submit tests. Please try again.");
    },
  });

  const addRow = () => append({ name: "", category: "", comment: "" });
  const removeRow = (idx: number) => remove(idx);

  const onSubmit = (form: FormValues) => {
    if (!userId || !appointmentId) {
      showErrorToast("Missing data", "Patient and appointment are required.");
      return;
    }

    const clean = (form.tests || []).filter(
      (t) => t.name.trim() && t.category.trim()
    );
    if (!clean.length) {
      showErrorToast(
        "Validation",
        "Add at least one test with name and category."
      );
      return;
    }
    const fu = (form.followUp || "").toLowerCase() as FollowUp;
    const validFollowUp: FollowUp =
      fu === "online" || fu === "physical" ? fu : "";

    const payload = {
      testRecommendations: {
        patientUserId: String(userId),
        appointmentId: String(appointmentId),
        followUpAppointment: validFollowUp || undefined,
        testData: clean.map((t) => ({
          name: t.name.trim(),
          category: t.category.trim(),
          comment: t.comment?.trim() || undefined,
        })),
      },
    } as const;

    mutation.mutate(payload as any);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Spacer space={16} />
      {/* Follow up (optional) */}
      {/* Reuse simple inputs to keep similar to notes form */}
      <Controller
        control={control}
        name="followUp"
        render={({ field }) => (
          <MultilineTextInput
            label="Follow-up (online/physical)"
            placeholder="Type 'online' or 'physical' (optional)"
            numberOfLines={1}
            value={field.value}
            onChangeText={(v) => field.onChange((v as any).toLowerCase())}
          />
        )}
      />

      {fields.map((row, idx) => (
        <View key={row.id} style={styles.block}>
          <Controller
            control={control}
            name={`tests.${idx}.name` as const}
            render={({ field }) => (
              <MultilineTextInput
                label={`Test Name #${idx + 1}`}
                numberOfLines={1}
                value={field.value}
                onChangeText={field.onChange}
                placeholder="e.g. CBC"
              />
            )}
          />
          <Controller
            control={control}
            name={`tests.${idx}.category` as const}
            render={({ field }) => (
              <MultilineTextInput
                label="Category"
                numberOfLines={1}
                value={field.value}
                onChangeText={field.onChange}
                placeholder="e.g. Hematology"
              />
            )}
          />
          <Controller
            control={control}
            name={`tests.${idx}.comment` as const}
            render={({ field }) => (
              <MultilineTextInput
                label="Comment (optional)"
                numberOfLines={3}
                value={field.value || ""}
                onChangeText={field.onChange}
                placeholder="Any additional note"
              />
            )}
          />
          <View style={{ flexDirection: "row", gap: 12 }}>
            <Button text="Add Row" variant="secondary" onPress={addRow} />
            {fields.length > 1 && (
              <Button
                text="Remove"
                variant="secondary"
                onPress={() => removeRow(idx)}
              />
            )}
          </View>
        </View>
      ))}

      <Button
        text="Send"
        onPress={handleSubmit(onSubmit)}
        loading={mutation.isPending}
        extraStyles={{ marginTop: 16 }}
      />
      <Spacer space={40} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.OTHERS.mainBackground },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 28 },
  title: {
    ...TextStyles.BODY.LG,
    fontWeight: "600",
    color: Colors.GREEN.ELEVEN,
  },
  block: { marginTop: 16, gap: 10 },
});
