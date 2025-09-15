import React from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import MultilineTextInput from "@/components/global/Inputs/MultilineTextInput";
import { SYMPTOMS, DIAGNOSIS } from "@/constants/doctorNotes";
import Button from "@/components/global/Button";
import { router } from "expo-router";
import { useMutation } from "@tanstack/react-query";
import useToast from "@/hooks/useToast";
import { ICreateDoctorNotePayload } from "@/interfaces/notes";
import { createDoctorNote } from "@/services/notes.service";
import { APP_ROUTES } from "@/config/routes";
import Spacer from "@/components/global/Spacer";

interface Props {
  appointmentId?: string;
  patientId?: string;
}
const CreateNote = ({ appointmentId, patientId }: Props) => {
  const [selectedSymptoms, setSelectedSymptoms] = React.useState<string[]>([]);
  const [selectedDiagnosis, setSelectedDiagnosis] = React.useState<string[]>(
    []
  );
  const [customSymptoms, setCustomSymptoms] = React.useState("");
  const [customDiagnosis, setCustomDiagnosis] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [history, setHistory] = React.useState("");
  const [treatmentPlan, setTreatmentPlan] = React.useState("");
  const { showErrorToast, showSuccessToast } = useToast();

  const mutation = useMutation({
    mutationFn: (payload: ICreateDoctorNotePayload) =>
      createDoctorNote(payload),
    onSuccess: () => {
      showSuccessToast("Note added", "Your note has been saved successfully.");
      router.push({ pathname: APP_ROUTES.SUCCESS_SCREEN.NOTE.CREATED });
    },
    onError: (err) => {
      console.error("Error creating doctor noteeee:", err);
      showErrorToast("Error", "Unable to save note. Please try again.");
    },
  });

  const handleSend = React.useCallback(() => {
    if (!patientId) {
      showErrorToast("Missing data", "Patient ID is required.");
      return;
    }
    if (!notes || notes.trim().length === 0) {
      showErrorToast("Validation", "Please enter a note.");
      return;
    }

    const allSymptoms = [...selectedSymptoms];
    if (customSymptoms.trim()) {
      allSymptoms.push(customSymptoms.trim());
    }

    const allDiagnosis = [...selectedDiagnosis];
    if (customDiagnosis.trim()) {
      allDiagnosis.push(customDiagnosis.trim());
    }

    const payload: ICreateDoctorNotePayload = {
      patientId: String(patientId),
      appointmentId: appointmentId ? String(appointmentId) : undefined,
      noteType: appointmentId ? "appointment" : "patient",
      content: notes.trim(),
      symptoms: JSON.stringify(allSymptoms),
      diagnosis: JSON.stringify(allDiagnosis),
      // history: history.trim(),
      // treatmentPlan: treatmentPlan.trim(),
    };

    console.log("Creating note with payload:", payload);

    mutation.mutate(payload);
  }, [appointmentId, mutation, notes, patientId, showErrorToast, selectedSymptoms, selectedDiagnosis, customSymptoms, customDiagnosis]);

  const toggleItem = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    item: string
  ) => {
    const exists = list.includes(item);
    if (exists) setList(list.filter((x) => x !== item));
    else setList([...list, item]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Spacer space={32} />
      <View
        style={[
          styles.section,
          {
            marginBottom: 12,
          },
        ]}
      >
        <Text style={styles.sectionTitle}>Symptoms</Text>
        <View style={styles.chipsWrap}>
          {SYMPTOMS.map((symptom) => {
            const selected = selectedSymptoms.includes(symptom);
            return (
              <Pressable
                key={symptom}
                onPress={() =>
                  toggleItem(selectedSymptoms, setSelectedSymptoms, symptom)
                }
                style={[styles.chip, selected && styles.chipSelected]}
                hitSlop={8}
              >
                <Text
                  style={[styles.chipText, selected && styles.chipTextSelected]}
                >
                  {symptom}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.customInputWrapper}>
        <MultilineTextInput
          label="Additional Symptoms"
          labelInside
          placeholder="Type additional symptoms here..."
          value={customSymptoms}
          onChangeText={setCustomSymptoms}
          numberOfLines={3}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Diagnosis</Text>
        <View style={styles.chipsWrap}>
          {DIAGNOSIS.map((diag) => {
            const selected = selectedDiagnosis.includes(diag);
            return (
              <Pressable
                key={diag}
                onPress={() =>
                  toggleItem(selectedDiagnosis, setSelectedDiagnosis, diag)
                }
                style={[styles.chip, selected && styles.chipSelected]}
                hitSlop={8}
              >
                <Text
                  style={[styles.chipText, selected && styles.chipTextSelected]}
                >
                  {diag}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.customInputWrapper}>
        <MultilineTextInput
          label="Additional Diagnosis"
          labelInside
          placeholder="Type additional diagnosis here..."
          value={customDiagnosis}
          onChangeText={setCustomDiagnosis}
          numberOfLines={3}
        />
      </View>

      <View style={styles.notesWrapper}>
        <MultilineTextInput
          label="Notes"
          labelInside
          placeholder="Drink lots of water and take time to rest"
          value={notes}
          onChangeText={setNotes}
          numberOfLines={6}
        />
      </View>

      {/* <View style={styles.notesWrapper}>
        <MultilineTextInput
          label="History"
          labelInside
          placeholder="e.g. Past medical history, allergies, ongoing conditions"
          value={history}
          onChangeText={setHistory}
          numberOfLines={4}
        />
      </View> */}

      {/* <View style={styles.notesWrapper}>
        <MultilineTextInput
          label="Treatment Plan"
          labelInside
          placeholder="e.g. Medications, lifestyle changes, follow-up plan"
          value={treatmentPlan}
          onChangeText={setTreatmentPlan}
          numberOfLines={4}
        />
      </View> */}

      <Button
        text={"Send"}
        loading={mutation.isPending}
        // loading={mutation.isPending}
        extraStyles={styles.sendButton}
        onPress={handleSend}
      />
    </ScrollView>
  );
};

export default CreateNote;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.OTHERS.mainBackground,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 28,
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    ...TextStyles.BODY.LG,
    color: Colors.GREEN.ELEVEN,
    fontWeight: "600",
    marginBottom: 12,
  },
  chipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 4,
    backgroundColor: Colors.OTHERS.WHITE,
    borderWidth: 1,
    borderColor: Colors.OTHERS.WISDOM,
  },
  chipSelected: {
    backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
    borderColor: Colors.OTHERS.BASILISK_LIZARD,
  },
  chipText: {
    ...TextStyles.BODY.SM,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  chipTextSelected: {
    fontFamily: "Roboto_500Medium",
  },
  notesWrapper: {
    marginTop: 8,
    marginBottom: 24,
  },
  customInputWrapper: {
    marginTop: 8,
    marginBottom: 18,
  },
  sendButton: {
    marginTop: 8,
    // borderRadius: 40,
    // height: 56,
  },
});
