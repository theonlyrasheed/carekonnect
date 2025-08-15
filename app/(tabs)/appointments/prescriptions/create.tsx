import React from "react";
import { StyleSheet, KeyboardAvoidingView, Platform, View } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import ScreenSection from "@/components/global/ScreenSection";
import TextStyles from "@/constants/TextStyles";
import { useLocalSearchParams, router } from "expo-router";
import { Colors } from "@/constants/Colors";
import CreatePrescriptionForm from "@/components/organisms/Appointments/Prescriptions/CreatePrescription";
import FormWrapper from "@/components/atoms/FormWrapper";

export default function CreatePrescriptionScreen() {
  const params = useLocalSearchParams();

  return (
    <CustomSafeArea removeTopSpacing>
      <FormWrapper>
        <CreatePrescriptionForm
          appointmentId={params.appointmentId as string}
        />
      </FormWrapper>
    </CustomSafeArea>
  );
}

const styles = StyleSheet.create({
  addMoreRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 4,
    marginTop: 8,
    marginBottom: 8,
  },
  addMoreIcon: {
    color: Colors.GREEN.ELEVEN,
    fontSize: 18,
    fontWeight: "700",
  },
  addMoreText: {
    ...TextStyles.BODY.SM,
    color: Colors.GREEN.ELEVEN,
    fontWeight: "600",
  },
});
