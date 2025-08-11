import { Dimensions, FlatList, StyleSheet } from "react-native";
import React from "react";
import ScreenSection from "@/components/global/ScreenSection";
import AppointmentCard from "@/components/molecules/Appointments/AppointmentCard";
import { useQuery } from "@tanstack/react-query";
import { formatDateTime, maxItemsToShowFromArray } from "@/utils/general";
import { fetchMyAppointments } from "@/services/appointment.service";
import { ThemedView } from "@/components/ThemedView";
import EmptyFallback from "@/components/global/EmptyFallback";
const { width } = Dimensions.get("screen");

const NewAppointments = () => {
  const appointment = useQuery({
    queryKey: ["my-appointment"],
    queryFn: () => fetchMyAppointments({ limit: 3, page: 1 }),
  });
  const ITEM_WIDTH = 130;
  const SPACING = 10;

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (ITEM_WIDTH + SPACING));
  };

  if (appointment?.isLoading) {
    return null;
  }

  const upcomingAppointments =
    appointment?.data?.data?.filter(
      (appointment) => appointment.status === "upcoming"
    ) || [];

  return (
    <ScreenSection
      sectionTitle="Upcoming appointments"
      link={{ text: "View All", href: "/appointments" }}
    >
      {upcomingAppointments.length === 0 ? (
        <EmptyFallback
          title="No Upcoming Appointments"
          message="You have no upcoming appointments."
        />
      ) : (
        <FlatList
          data={maxItemsToShowFromArray(upcomingAppointments, 5)}
          horizontal
          pagingEnabled
          snapToInterval={ITEM_WIDTH + SPACING}
          decelerationRate="fast"
          renderItem={({ item: appointment, index }) => {
            const { timeAvailability, status, appointmentStartAt, user, notes } =
              (appointment || {}) as any;
            const doctorDetails = timeAvailability?.doctorDetails as any;

            return (
              <ThemedView
                style={{
                  maxWidth: width,
                  paddingRight: 15,
                }}
              >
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
                />
              </ThemedView>
            );
          }}
          keyExtractor={(item, index) => index.toString()}
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
        />
      )}
    </ScreenSection>
  );
};

export default NewAppointments;

const styles = StyleSheet.create({});
