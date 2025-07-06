import { View, Text, StyleSheet } from "react-native";
import React from "react";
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
        <FullScreenLoader size="small" heading="" loadingText="" />
      )}
      {vitals.isError && (
        <ErrorFallback
          message={
            vitals.error instanceof Error
              ? vitals.error.message
              : "Failed to fetch vitals."
          }
        />
      )}
      {vitals.isSuccess && !Boolean(vitals.data) && (
        <EmptyFallback message="No vitals data found." />
      )}
      {vitals.data && (
        <View style={styles.vitalsContainer}>
          <View>
            <Text style={styles.vitalsText}>
              Blood Pressure: {vitalsData?.bloodPressure} mmHg
            </Text>
            <Text style={styles.vitalsText}>
              Heart Rate: {vitalsData?.heartRate} bpm
            </Text>
            <Text style={styles.vitalsText}>
              Height:{" "}
              {(vitalsData?.height || 0) + " " + (vitalsData?.heightUnit || "")}
            </Text>
            <Text style={styles.vitalsText}>
              Weight:{" "}
              {(vitalsData?.weight || 0) + " " + (vitalsData?.weightUnit || "")}
            </Text>
          </View>
          <Text style={styles.lastUpdate}>Updated {lastUpdated()}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: Colors.OTHERS.COPPER_PYRITE_GREEN,
  },
  vitalsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: Colors.OTHERS.BASILISK_LIZARD,
    textDecorationLine: "underline",
    fontWeight: "500",
    fontSize: 14,
    marginBottom: 8,
  },
  vitalsText: {
    fontSize: 12,
    color: Colors.light.white,
    fontWeight: "500",
    marginBottom: 4,
  },
  lastUpdate: {
    fontSize: 10,
    color: Colors.OTHERS.HORNBLENDE_GREEN,
    fontWeight: "400",
    backgroundColor: Colors.OTHERS.COLD_BLOODED,
    padding: 8,
    borderRadius: 8,
  },
});

export default PatientVitals;
