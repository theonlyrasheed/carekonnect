import { Dimensions, RefreshControl, StyleSheet, View } from "react-native";
import React, { useState } from "react";
import TopNavigation from "@/components/navigation/TopNavTabs";
import { IAppointment } from "@/interfaces/appointments";
import {
  ongoingAppointments,
  upcomingAppointments,
  completedAppointments,
} from "@/store/screens/appointments";
import AppointmentCard from "@/components/molecules/Appointments/AppointmentCard";
import {
  ContainerFlatlist,
  ContainerScrollView,
  ThemedView,
} from "@/components/ThemedView";
import appointment from "@/assets/icons/Appointment";
import Button from "@/molecules/Input/Button";
import { formatDate, formatDateTime } from "@/utils/general";
import EmptyFallback from "@/components/global/EmptyFallback";

enum TABS {
  ONGOING = "Ongoing",
  UPCOMING = "Upcoming",
  COMPLETED = "Completed",
}

interface AppointmentTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  refresh: React.ReactNode;
  appointments: IAppointment[];
  tabs: string[];
  loading?: boolean;
}
const { height, width } = Dimensions.get("window");

const AppointmentTabs: React.FC<AppointmentTabsProps> = (props) => {
  const getActiveTabData = (): IAppointment[] => {
    return props.appointments || [];
  };

  console.log("Appointments data:", props.appointments);

  return (
    <View style={styles.container}>
      <TopNavigation
        tabs={props.tabs}
        activeTab={props.activeTab}
        setActiveTab={props.setActiveTab}
      >
        <ContainerScrollView
          style={styles.listContainer}
          refreshControl={props.refresh as any}
        >
          {getActiveTabData()?.map((appointment: IAppointment) => {
            const { timeAvailability, status, appointmentStartAt, user, notes } =
              (appointment || {}) as any;
            const doctorDetails = timeAvailability?.doctorDetails as any;

            return (
              <ThemedView key={appointment?.id} style={{ marginVertical: 10 }}>
                <AppointmentCard
                  appointmentDate={formatDateTime(appointmentStartAt) as string}
                  appointmentStatus={status}
                  hospitalName={doctorDetails?.clinicName}
                  doctorName={
                    user
                      ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || "Patient"
                      : "Patient"
                  }
                  tagText={notes || undefined}
                  id={appointment?.id}
                  paymentStatus={status}
                />
              </ThemedView>
            );
          })}
          {getActiveTabData().length <= 0 && !props.loading ? (
            <EmptyFallback
              title={`No ${props.activeTab} Appointments`}
              message={`You have no ${props.activeTab.toLowerCase()} appointments`}
              messageStyle={{ fontSize: 15, width: width - 100 }}
            />
          ) : null}
        </ContainerScrollView>
      </TopNavigation>
    </View>
  );
};

export default AppointmentTabs;

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  listContainer: {
    gap: 16,
    marginTop: 16,
    marginBottom: 16,
    height: height,
    // flex: 1,
  },
});
