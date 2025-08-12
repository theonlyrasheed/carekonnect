import {
  Dimensions,
  FlatList,
  StyleSheet,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import React, { useMemo } from "react";
import ScreenSection from "@/components/global/ScreenSection";
import AppointmentCard from "@/components/molecules/Appointments/AppointmentCard";
import { useQuery } from "@tanstack/react-query";
import { formatDateTime, maxItemsToShowFromArray } from "@/utils/general";
import { fetchMyAppointments } from "@/services/appointment.service";
import { ThemedView } from "@/components/ThemedView";
import EmptyFallback from "@/components/global/EmptyFallback";
import GroupAppointmentCardSkeleton from "@/components/global/Loader/Skeletons/AppointmentCardSkeleton";
import { IAppointmentApi } from "@/interfaces/doctors";
import { IPagination } from "@/interfaces/Pagination";
const { width } = Dimensions.get("screen");

interface NewAppointmentsProps {
  selectedDate?: Date | string | number | null;
}

const NewAppointments: React.FC<NewAppointmentsProps> = ({ selectedDate }) => {
  const appointment = useQuery<IPagination<IAppointmentApi> | null>({
    queryKey: ["my-appointment", { page: 1, limit: 3, scope: "home" }],
    queryFn: () => fetchMyAppointments({ limit: 3, page: 1 }),
  });
  const SPACING = 12;
  const ITEM_WIDTH = Math.round(width * 0.8); // ~80% width so next card peeks

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (ITEM_WIDTH + SPACING));
  };

  // Always compute data-driven memo before any early returns to keep hook order stable
  const upcomingAppointments = appointment?.data?.data || [];
  const displayedAppointments = useMemo(() => {
    if (!selectedDate) return upcomingAppointments;
    const target = new Date(selectedDate);
    return upcomingAppointments.filter((a) => {
      const iso = a.appointmentStartAt || a.timeAvailability?.startDateTime;
      if (!iso) return false;
      const d = new Date(iso);
      return (
        d.getFullYear() === target.getFullYear() &&
        d.getMonth() === target.getMonth() &&
        d.getDate() === target.getDate()
      );
    });
  }, [upcomingAppointments, selectedDate]);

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

  return (
    <ScreenSection
      sectionTitle="Upcoming appointments"
      link={{ text: "View All", href: "/appointments" }}
      containerStyles={{
        marginBottom: 34,
      }}
    >
    {displayedAppointments.length === 0 ? (
        <EmptyFallback
          title="No Upcoming Appointments"
          message="You have no upcoming appointments."
        />
      ) : (
        <FlatList<IAppointmentApi>
      data={maxItemsToShowFromArray(displayedAppointments as IAppointmentApi[], 5)}
          horizontal
          snapToInterval={ITEM_WIDTH + SPACING}
          decelerationRate="fast"
          snapToAlignment="start"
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
                  width: ITEM_WIDTH,
                  marginRight: SPACING,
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
                  useFullWidth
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
