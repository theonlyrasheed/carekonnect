import {
  Dimensions,
  FlatList,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import React from "react";
import ScreenSection from "@/components/global/ScreenSection";
import AppointmentCard from "@/components/molecules/Appointments/AppointmentCard";
import { useQuery } from "@tanstack/react-query";
import { formatDateTime, maxItemsToShowFromArray } from "@/utils/general";
import { fetchMyAppointments } from "@/services/appointment.service";
import { ThemedView } from "@/components/ThemedView";
import EmptyFallback from "@/components/global/EmptyFallback";
import GroupAppointmentCardSkeleton, {
  SingleAppointmentCardSkeleton,
} from "@/components/global/Loader/Skeletons/AppointmentCardSkeleton";
import { IAppointmentApi } from "@/interfaces/doctors";
import { IPagination } from "@/interfaces/Pagination";
const { width } = Dimensions.get("screen");

const NewAppointments = () => {
  const appointment = useQuery<IPagination<IAppointmentApi> | null>({
    queryKey: ["my-appointment"],
    queryFn: () => fetchMyAppointments({ limit: 3, page: 1 }),
  });
  const ITEM_WIDTH = 130;
  const SPACING = 10;

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (ITEM_WIDTH + SPACING));
  };

  if (appointment?.isLoading) {
    return (
      <ScreenSection
        sectionTitle="Upcoming appointments"
        link={{ text: "View All", href: "/appointments" }}
      >
        <GroupAppointmentCardSkeleton num={3} />
      </ScreenSection>
    );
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
        <FlatList<IAppointmentApi>
          data={maxItemsToShowFromArray(
            upcomingAppointments as IAppointmentApi[],
            5
          )}
          horizontal
          pagingEnabled
          snapToInterval={ITEM_WIDTH + SPACING}
          decelerationRate="fast"
          renderItem={({ item: appointment, index }) => {
            const {
              timeAvailability,
              status,
              appointmentStartAt,
              user,
              notes,
            } = appointment || ({} as IAppointmentApi);
            const doctorDetails = timeAvailability?.doctorDetails;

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
                  hospitalName={(doctorDetails?.clinicName as string) || ""}
                  doctorName={
                    user
                      ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() ||
                        "Patient"
                      : "Patient"
                  }
                  tagText={notes || undefined}
                  id={appointment.id}
                  paymentStatus={status}
                />
              </ThemedView>
            );
          }}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
        />
      )}
    </ScreenSection>
  );
};

export default NewAppointments;

const styles = StyleSheet.create({});
