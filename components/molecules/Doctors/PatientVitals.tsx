import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { fetchPatientVitalsByUserId } from "@/services/patients.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import ErrorFallback from "@/components/global/ErrorFallback";
import EmptyFallback from "@/components/global/EmptyFallback";
import { Colors } from "@/constants/Colors";
import { DateTime } from "luxon";

interface Props {
  userId: string;
}

const PatientVitals = ({ userId }: Props) => {
  const vitals = useQuery({
    queryKey: ["patientVitals", userId],
    queryFn: () => fetchPatientVitalsByUserId(userId),
    enabled: !!userId,
  });

  const vitalsData = vitals?.data?.[0];

  const lastUpdated = () => {
    if (!vitalsData?.updatedAt) return "N/A";
    const date = DateTime.fromISO(vitalsData.updatedAt);
    return date.isValid ? date.toRelative() : "N/A";
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vitals</Text>

      {vitals.isPending && (
        <FullScreenLoader hideLoadingText size="small" heading="" loadingText="" />
      )}
      {vitals.isError && (
        <ErrorFallback
          message={
            vitals.error instanceof Error ? vitals.error.message : "Failed to fetch vitals."
          }
        />
      )}
      {vitals.isSuccess && !Boolean(vitals.data) && (
        <EmptyFallback message="No vitals data found." />
      )}

      {vitals.data && (
        <View style={styles.vitalsRow}>
          <View style={styles.leftCol}>
            <Text style={styles.vitalsText}>
              Blood Pressure: {vitalsData?.bloodPressure || 0} mmHg
            </Text>
            <Text style={styles.vitalsText}>Heart Rate: {vitalsData?.heartRate || 0} bpm</Text>
            <Text style={styles.vitalsText}>
              Height: {(vitalsData?.height || 0) + " " + (vitalsData?.heightUnit || "")}
            </Text>
            <Text style={styles.vitalsText}>
              Weight: {(vitalsData?.weight || 0) + " " + (vitalsData?.weightUnit || "")}
            </Text>
          </View>
          <View style={styles.badgeWrap}>
            <Text style={styles.badge}>Updated {lastUpdated()}</Text>
          </View>
        </View>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    // flex: 1,
    padding: 16,
    borderRadius: 16,
    backgroundColor: Colors.OTHERS.USMC_GREEN,
  },
  title: {
    color: Colors.OTHERS.BASILISK_LIZARD,
    textDecorationLine: "underline",
    fontWeight: "600",
    fontSize: 14,
    marginBottom: 8,
  },
  vitalsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  leftCol: {
    flex: 1,
    paddingRight: 12,
  },
  vitalsText: {
    fontSize: 12,
    color: Colors.OTHERS.WHITE,
    fontWeight: "500",
    marginBottom: 6,
  },
  badgeWrap: {
    alignItems: "flex-end",
  },
  badge: {
    fontSize: 12,
    color: Colors.OTHERS.HORNBLENDE_GREEN,
    fontWeight: "600",
    backgroundColor: Colors.OTHERS.COLD_BLOODED,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
});

export default PatientVitals;
