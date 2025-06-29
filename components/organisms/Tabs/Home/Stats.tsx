import { View, Text } from "react-native";
import React from "react";
import RateCard from "@/components/molecules/Doctors/RateCard";
import { StyleSheet } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { useUser } from "@/hooks/useUser";
import { fetchDoctorById } from "@/services/doctors.service";

const DoctorStats = () => {
  const { user } = useUser();
  const results = useQuery({
    queryKey: ["stats"],
    queryFn: () => fetchDoctorById(user?.id || ""),
    enabled: Boolean(user?.id),
  });

  return (
    <View style={styles.rateCards}>
      <RateCard
        title={15}
        subTitle="Appointments"
        variant="green"
        wrapperStyle={styles.rateCard}
      />
      <RateCard
        title={45}
        subTitle="Prescriptions"
        variant="blue"
        wrapperStyle={styles.rateCard}
      />
      <RateCard
        title={71}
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
