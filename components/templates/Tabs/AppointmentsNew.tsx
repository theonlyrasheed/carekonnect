import {
  Dimensions,
  RefreshControl,
  StyleSheet,
  View,
  FlatList,
} from "react-native";
import React, { useCallback, useState } from "react";
import TopNavigation from "@/components/navigation/TopNavTabs";
import AppointmentCard from "@/components/molecules/Appointments/AppointmentCard";
import { formatDateTime } from "@/utils/general";
import EmptyFallback from "@/components/global/EmptyFallback";
import { IAppointmentApi } from "@/interfaces/doctors";
import Spacer from "@/components/global/Spacer";
import AppointmentSearchBar from "@/components/molecules/Appointments/AppointmentSearchBar";
import { useQuery } from "@tanstack/react-query";
import { fetchMyAppointments } from "@/services/appointment.service";
import { Colors } from "@/constants/Colors";
import { useFocusEffect } from "expo-router";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";

enum TABS {
  PENDING = "Pending",
  ONGOING = "Ongoing",
  UPCOMING = "Upcoming",
  RESCHEDULED = "Rescheduled",
  COMPLETED = "Completed",
  CANCELLED = "Cancelled",
}

const { width } = Dimensions.get("window");

const AppointmentsTemplate = () => {
  const [activeTab, setActiveTab] = useState(TABS.PENDING);
  const tabs = Object.values(TABS);

  const appointments = useQuery({
    queryKey: ["appointments", { page: 1, limit: 100, state: activeTab }],
    queryFn: async (input) => fetchMyAppointments(input.queryKey?.[1] as any),
  });

  const [isRefreshing, setIsRefreshing] = useState(false);
  const onRefresh = async () => {
    try {
      setIsRefreshing(true);
      await appointments.refetch();
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      appointments.refetch();
    }, [appointments.refetch])
  );

  const refreshControl = (
    <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
  );

  const appointmentStatus = (status: TABS): IAppointmentApi[] => {
    const list = appointments.data?.data ?? [];
    const target = String(status).toLowerCase();

    return list.filter((appointment) => {
      const apptStatus = String(appointment?.status ?? "").toLowerCase();
      const drStatus = appointment?.doctorStatus?.toLowerCase()

      if (apptStatus === "upcoming") {
        if (target === "pending") {
          // Upcoming + doctorStatus=pending should appear under Pending tab
          return drStatus === "pending";
        }
        if (target === "upcoming") {
          // Upcoming + doctorStatus=accepted (or not set) appears under Upcoming tab
          return drStatus === "accepted" || !drStatus;
        }
        // Do not include upcoming items in other tabs
        return false;
      }

      return apptStatus === target;
    });
  };

  const getActiveTabData = (): IAppointmentApi[] => {
    switch (activeTab) {
      case TABS.PENDING:
        return appointmentStatus(TABS.PENDING);
      case TABS.ONGOING:
        return appointmentStatus(TABS.ONGOING);
      case TABS.UPCOMING:
        return appointmentStatus(TABS.UPCOMING);
      case TABS.RESCHEDULED:
        return appointmentStatus(TABS.RESCHEDULED);
      case TABS.COMPLETED:
        return appointmentStatus(TABS.COMPLETED);
      case TABS.CANCELLED:
        return appointmentStatus(TABS.CANCELLED);
      default:
        return appointments.data?.data || [];
    }
  };

  const renderItem = ({ item }: { item: IAppointmentApi }) => {
    const { timeAvailability, status, appointmentStartAt, user, notes } =
      item || {};
    const doctorDetails = timeAvailability?.doctorDetails;
    const patient = user;

    return (
      <View key={item?.id} style={styles.appointmentCard}>
        <AppointmentCard
          appointmentDate={formatDateTime(appointmentStartAt) as string}
          appointmentStatus={status}
          hospitalName={doctorDetails?.clinicName as string}
          useFullWidth
          doctorName={
            patient
              ? `${patient?.firstName ?? ""} ${patient?.lastName ?? ""}`.trim() ||
                "Patient"
              : "Patient"
          }
          tagText={notes || undefined}
          id={item?.id}
          paymentStatus={status}
        />
      </View>
    );
  };

  const EmptyList = () => (
    <EmptyFallback
      title={`No ${activeTab} Appointments`}
      message={`You have no ${activeTab.toLowerCase()} appointments`}
      messageStyle={{ fontSize: 15, width: width - 100 }}
    />
  );

  return (
    <View style={styles.container}>
      <Spacer space={10} />
      <FlatList
        ListHeaderComponent={
          <View style={styles.stickyHeader}>
            <AppointmentSearchBar />
            <TopNavigation
              tabs={tabs}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              wrapperStyle={styles.topNav}
            >
              <Spacer space={10} />
            </TopNavigation>
          </View>
        }
        stickyHeaderIndices={[0]}
        data={getActiveTabData()}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContainer, styles.flexGrow]}
        ListEmptyComponent={
          appointments.isLoading ? (
            <View style={styles.emptyCenter}>
              <FullScreenLoader
                hideLoadingText
                heading=""
                loadingText=""
                size="small"
              />
            </View>
          ) : (
            EmptyList
          )
        }
        refreshControl={refreshControl}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default AppointmentsTemplate;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
  },
  appointmentCard: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
  },
  topNav: {
    marginTop: 10,
  },
  stickyHeader: {
    backgroundColor: Colors.light.background,
    zIndex: 1,
  },
  listContainer: {
    gap: 16,
    paddingBottom: 16,
  },
  flexGrow: {
    flexGrow: 1,
  },
  emptyCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
});
