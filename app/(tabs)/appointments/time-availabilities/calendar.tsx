import { View, StyleSheet, ScrollView, FlatList } from "react-native";
import React, { useState } from "react";
import CustomDatePicker from "@/molecules/Input/CustomDatePicker";
import CustomSafeArea from "@/components/CustomSafeArea";
import Spacer from "@/components/global/Spacer";
import SearchInput from "@/components/global/Inputs/SearchInput";
import ScreenSection from "@/components/global/ScreenSection";
import AppointmentCard from "@/components/molecules/Appointments/AppointmentCard";
import { useQuery } from "@tanstack/react-query";
import { fetchMyAppointments } from "@/services/appointment.service";
import { formatDateTime } from "@/utils/general";
import { RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import useAppStore from "@/store/zustand/app.zustand";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import EmptyFallback from "@/components/global/EmptyFallback";

const CalendarScreen = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const appointments = useQuery({
    queryKey: ["my-appointments"],
    queryFn: () => fetchMyAppointments({ limit: 10, page: 1 }),
  });

  const handlePatientSearch = (
    value: string | undefined,
    category?: string | undefined
  ) => {
    if (value?.trim()) {
      useAppStore.setState({ search: value, category });
      router.push({
        pathname: ApplicationRoutes.SEARCH.INDEX as RelativePathString,
        params: { search: value, category },
      });
    }
  };

  // Filter upcoming appointments
  const upcomingAppointments =
    appointments?.data?.data?.filter(
      (appointment) => appointment.status === "upcoming"
    ) || [];

  const renderAppointmentItem = ({ item: appointment }: { item: any }) => {
    const { timeAvailability, status, appointmentStartAt, user, notes } = appointment || {};
    const doctorDetails = timeAvailability?.doctorDetails as any;

    return (
      <View style={styles.appointmentItem}>
        <AppointmentCard
          appointmentDate={formatDateTime(appointmentStartAt) as string}
          appointmentStatus={status || "Upcoming"}
          hospitalName={doctorDetails?.clinicName}
          doctorName={
            user
              ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || "Patient"
              : "Patient"
          }
          tagText={notes || undefined}
          id={appointment?.id}
          paymentStatus={appointment.status}
          useFullWidth={true}
        />
      </View>
    );
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView style={styles.container}>
        <Spacer space={30} />

        {/* Patient Search Bar */}
        <SearchInput
          placeholder="Search for patients"
          wrapperStyle={styles.searchWrapper}
          onSubmit={handlePatientSearch}
        />

        <Spacer space={20} />

        {/* Calendar */}
        <CustomDatePicker
          mode="single"
          initialView="day"
          // value={selectedDate}
          showOutsideDays={false}
          minDate={new Date()}
        />

        <Spacer space={30} />

        {/* Upcoming Appointments */}
        <ScreenSection
          sectionTitle="Upcoming Appointments"
          link={{
            text: "View All",
            href: ApplicationRoutes.TABS.APPOINTMENTS
              .INDEX as RelativePathString,
          }}
        >
          {appointments.isLoading ? (
            <FullScreenLoader
              loadingText=""
              size="small"
              heading=""
              hideLoadingText
            />
          ) : upcomingAppointments.length > 0 ? (
            <FlatList
              data={upcomingAppointments}
              renderItem={renderAppointmentItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
            />
          ) : (
            <EmptyFallback
              title="No Upcoming Appointments"
              message="You have no upcoming appointments."
              // messageStyle={{ fontSize: 15 }}
            />
          )}
        </ScreenSection>
      </ScrollView>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  searchWrapper: {
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 8,
  },
  appointmentItem: {
    marginBottom: 10,
  },
  loadingContainer: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyContainer: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default CalendarScreen;
