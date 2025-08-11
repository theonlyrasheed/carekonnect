import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from "react-native";

import React, { useMemo, useState } from "react";
import DetailsLayoutItem from "@/components/global/DetailsLayout/DetailsLayoutItem";
import { useLocalSearchParams, useRouter } from "expo-router";
import { addPrescription } from "@/services/prescriptions.service";
import { useMutation } from "@tanstack/react-query";
import CustomSafeArea from "@/components/CustomSafeArea";
import { useUser } from "@/hooks/useUser";

const PreviewPrescriptionScreen = () => {
  const { user } = useUser();
  const params = useLocalSearchParams<{
    prescriptions?: string;
    id?: string;
  }>();
  const router = useRouter();
  const [success, setSuccess] = useState(false);

  const mutation = useMutation({
    mutationFn: async (payload: any) => addPrescription(payload),
  });

  const prescriptions: any[] = useMemo(() => {
    if (params.prescriptions) {
      try {
        const arr = JSON.parse(params.prescriptions);
        if (Array.isArray(arr)) return arr;
      } catch {}
    }
    return [];
  }, [params.prescriptions]);

  const handleSend = async () => {
    setSuccess(false);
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
      await mutation.mutateAsync({ prescriptions: prescriptionsPayload });
      setSuccess(true);
    } catch (e: any) {
        console.log('errorrr', e);
      // error handled by mutation
    }
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView
        style={{ flex: 1, paddingBottom: 32, backgroundColor: "#FAFBF2" }}
      >
        <View style={styles.card}>
          {prescriptions.length === 0 && (
            <Text>No prescriptions to preview.</Text>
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
              />
              <DetailsLayoutItem label="Dosage" value={pres.dosage || ""} />
              <DetailsLayoutItem
                label="Frequency"
                value={pres.frequency || ""}
              />
              <DetailsLayoutItem label="Duration" value={pres.duration || ""} />
              <DetailsLayoutItem label="Notes" value={pres.notes || ""} />
            </View>
          ))}
        </View>
        {mutation.isError && (
          <Text style={{ color: "red", textAlign: "center", marginTop: 12 }}>
            {mutation.error?.message || "Failed to send prescription(s)"}
          </Text>
        )}
        {success && (
          <Text style={{ color: "green", textAlign: "center", marginTop: 12 }}>
            Prescription(s) sent!
          </Text>
        )}
        <View style={{ flex: 1 }} />
        <Pressable
          style={({ pressed }) => [
            styles.sendButton,
            pressed && { opacity: 0.8 },
            mutation.isPending && { opacity: 0.6 },
          ]}
          onPress={handleSend}
          disabled={mutation.isPending || prescriptions.length === 0}
        >
          {mutation.isPending ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.sendButtonText}>Send</Text>
          )}
        </Pressable>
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
  sendButton: {
    backgroundColor: "#446832",
    borderRadius: 24,
    marginHorizontal: 16,
    marginTop: 32,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  sendButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});

export default PreviewPrescriptionScreen;
