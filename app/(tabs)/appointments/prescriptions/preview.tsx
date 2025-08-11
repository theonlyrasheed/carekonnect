import { View, Text, StyleSheet, ScrollView } from "react-native";

import React, { useMemo } from "react";
import DetailsLayoutItem from "@/components/global/DetailsLayout/DetailsLayoutItem";
import { useLocalSearchParams, useRouter } from "expo-router";
import { addPrescription } from "@/services/prescriptions.service";
import { useMutation } from "@tanstack/react-query";
import CustomSafeArea from "@/components/CustomSafeArea";
import { useUser } from "@/hooks/useUser";
import { APP_ROUTES } from "@/config/routes";
import useToast from "@/hooks/useToast";
import Button from "@/components/global/Button";
import Spacer from "@/components/global/Spacer";
import EmptyFallback from "@/components/global/EmptyFallback";

const PreviewPrescriptionScreen = () => {
  const { user } = useUser();
  const { showSuccessToast, showErrorToast } = useToast();

  const params = useLocalSearchParams<{
    prescriptions?: string;
    id?: string;
  }>();
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: async (payload: any) => addPrescription(payload),
  });

  const prescriptions: any[] = useMemo(() => {
    if (params.prescriptions) {
      try {
        const arr = JSON.parse(params.prescriptions);
        console.log("Parsed prescriptions:", arr);
        if (Array.isArray(arr)) return arr;
      } catch {
        console.error("Failed to parse prescriptions", params.prescriptions);
        showErrorToast("Error", "Failed to parse prescriptions data");
      }
    }
    return [];
  }, [params.prescriptions]);

  const handleSend = async () => {
    try {
      const prescriptionsPayload = prescriptions.map((pres) => ({
        userId: user?.id || "",
        appointmentId: params.id,
        name: pres.drugName,
        form: pres.form,
        frequency: pres.frequency,
        dose: pres.dosage,
        duration: pres.duration,
        notes: pres.notes?.trim() ? pres.notes.trim() : undefined,
      }));
      console.log("Sending prescriptions:", prescriptionsPayload);
      await mutation.mutateAsync(
        { prescriptions: prescriptionsPayload },
        {
          onSuccess: () => {
            showSuccessToast("Success", "Prescription(s) sent successfully!");
            router.push(APP_ROUTES.PRESCRIPTIONS.CREATE_SUCCESSFUL);
          },
          onError: (error: any) => {
            console.log("erroorr", error);
          },
        }
      );
    } catch (e: any) {
      console.log("errorrr", e);
      showErrorToast("Error", e?.message || "Failed to send prescription(s)");
    }
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView
        style={{ flex: 1, paddingBottom: 32, backgroundColor: "#FAFBF2" }}
      >
        <View style={styles.card}>
          {prescriptions.length === 0 && (
            <EmptyFallback
              title="No prescriptions to preview."
              message="You have no prescriptions to review at this time."
            />
          )}
          {prescriptions.map((pres, idx) => (
            <View
              key={idx}
              style={{ marginBottom: idx < prescriptions.length - 1 ? 24 : 0 }}
            >
              {/* No heading if only one prescription */}
              {prescriptions.length > 1 && (
                <Text style={styles.cardTitle}>Prescription {idx + 1}</Text>
              )}
              <DetailsLayoutItem
                label="Drug Name"
                value={pres.drugName || ""}
                wrapperStyles={{ marginBottom: 12 }}
              />
              <DetailsLayoutItem
                label="Dosage"
                value={pres.dosage || ""}
                wrapperStyles={{ marginBottom: 12 }}
              />
              <DetailsLayoutItem
                label="Form"
                value={pres.form || ""}
                wrapperStyles={{ marginBottom: 12 }}
              />
              <DetailsLayoutItem
                label="Frequency"
                value={pres.frequency || ""}
                wrapperStyles={{ marginBottom: 12 }}
              />
              <DetailsLayoutItem
                label="Duration"
                value={pres.duration || ""}
                wrapperStyles={{ marginBottom: 12 }}
              />
              <DetailsLayoutItem
                label="Notes"
                value={pres.notes || ""}
                wrapperStyles={{ marginBottom: 12 }}
              />
            </View>
          ))}
        </View>
        <Spacer space={50} />
        <View style={{ alignItems: "center" }}>
          <Button
            disabled={mutation.isPending || prescriptions.length === 0}
            onPress={handleSend}
            text="Send"
            loading={mutation.isPending}
            extraStyles={{ width: "90%" }}
          />
        </View>
      </ScrollView>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F4F5E9",
    borderRadius: 14,
    padding: 18,
    margin: 16,
    marginBottom: 0,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardTitle: {
    fontWeight: "700",
    fontSize: 15,
    marginBottom: 8,
    color: "#446832",
  },
});

export default PreviewPrescriptionScreen;
