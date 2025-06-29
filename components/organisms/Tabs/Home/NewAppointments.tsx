import { Dimensions, FlatList, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import ScreenSection from "@/components/global/ScreenSection";
import AppointmentCard from "@/components/molecules/Appointments/AppointmentCard";
import * as appointmentService from "@/services/appointment.service";
import { useQuery } from "@tanstack/react-query";
import { formatDateTime, maxItemsToShowFromArray } from "@/utils/general";
import { fetchMyAppointments } from "@/services/appointment.service";
import { ThemedView } from "@/components/ThemedView";
import routes from "@/config/routes";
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

  if (appointment?.isLoading || (!appointment?.data || !appointment?.data?.data?.length)) {
    return null;
  }

  // console.log(appointment.data, "098765res");

  return (
    <ScreenSection
      sectionTitle="New appointments"
      link={{ text: "View All", href: "/appointments" }}
    >
      <FlatList
        data={maxItemsToShowFromArray(appointment?.data?.data || [], 5)}
        horizontal
        pagingEnabled
        snapToInterval={ITEM_WIDTH + SPACING}
        decelerationRate="fast"
        // contentContainerStyle={{
        //   paddingHorizontal: SPACING / 2,
        //   gap: 10,
        // }}
        renderItem={({ item: appointment, index }) => {
          const { timeAvailability, status, appointmentStartAt } =
            (appointment || {}) as any;
          const doctorDetails = timeAvailability?.doctorDetails as any;
          const user = doctorDetails?.users as any;

          // console.log(appointment?.id, "098765res");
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
                    ? `Dr. ${user.firstName} ${user.lastName}`
                    : "This Doctor not available."
                }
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
    </ScreenSection>
  );
};

export default NewAppointments;

const styles = StyleSheet.create({});
