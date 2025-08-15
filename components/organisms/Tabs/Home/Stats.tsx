import { View, Text } from "react-native";
import React from "react";
import RateCard from "@/components/molecules/Doctors/RateCard";
import { StyleSheet } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { useUser } from "@/hooks/useUser";
import { fetchDoctorById, fetchDoctorStats } from "@/services/doctors.service";
import { IDoctorstats } from "@/interfaces/doctors";

const DoctorStats = () => {
  const { user } = useUser();
  const results = useQuery<IDoctorstats | null>({
    queryKey: ["stats"],
    queryFn: fetchDoctorStats,
  });

  const stats = results.data ?? null;
  const appt = stats?.appointment;
  const totalAppointments =
    (appt?.cancelled ?? 0) +
    (appt?.completed ?? 0) +
    (appt?.pending ?? 0) +
    (appt?.rescheduled ?? 0) +
    (appt?.upcoming ?? 0);
  const totalPatients = appt?.patients ?? 0;
  // Backend schema doesn't provide a prescriptions count in stats; keep 0 for now
  const totalPrescriptions = 0;

  return (
    <View style={styles.rateCards}>
      <RateCard
        title={totalAppointments}
        subTitle="Appointments"
        variant="green"
        wrapperStyle={styles.rateCard}
      />
      <RateCard
        title={totalPrescriptions}
        subTitle="Prescriptions"
        variant="blue"
        wrapperStyle={styles.rateCard}
      />
      <RateCard
        title={totalPatients}
        subTitle="Patients"
        variant="lightGreen"
        wrapperStyle={styles.rateCard}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  rateCards: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 20,
    marginBottom: 28,
    maxWidth: "100%",
  },
  rateCard: {
    width: "32%",
  },
});

export default DoctorStats;
