import {
  Dimensions,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import AppointmentTabs from "@/components/organisms/Appointments/AppointmentTabs";
import AppointmentSearchBar from "@/components/molecules/Appointments/AppointmentSearchBar";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchMyAppointments } from "@/services/appointment.service";
import useAuthStore from "@/store/zustand/auth.zustand";
import { mapQueryStatusFilter } from "react-query/types/core/utils";
import { loader } from "@/libs/loader";
import Button from "@/molecules/Input/Button";

const AppointmentsTemplate = () => {
  const [activeTab, setActiveTab] = useState("Upcoming");
  const tabs = ["Upcoming", "Ongoing", "Completed"];

  const appointments = useQuery({
    queryKey: ["appointments", { page: 1, limit: 100, state: activeTab }],
    queryFn: async (input) => fetchMyAppointments(input.queryKey?.[1] as any),
  });

  const onRefresh = async () => {
    try {
      await appointments.refetch();
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
    }
  };

  const refreshControl = (
    <RefreshControl refreshing={appointments.isLoading} onRefresh={onRefresh} />
  );
  return (
    <View style={styles.container}>
      <AppointmentSearchBar />

      {/* <Button onPress={onRefresh}>Reload</Button> */}
      <AppointmentTabs
        loading={appointments.isLoading}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabs={tabs}
        appointments={(appointments.data as any)?.data as any}
        refresh={refreshControl as any}
      />
    </View>
  );
};

export default AppointmentsTemplate;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    minHeight: 600,
    gap: 8,
    paddingTop: 22,
  },
});
