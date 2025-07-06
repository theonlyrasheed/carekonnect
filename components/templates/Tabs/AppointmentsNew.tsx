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

enum TABS {
  PENDING = "Pending",
  UPCOMING = "Upcoming",
  ONGOING = "Ongoing",
  RESCHEDULED = "Rescheduled",
  COMPLETED = "Completed",
}

interface AppointmentTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  refresh: React.ReactNode;
  appointments: IAppointmentApi[];
  tabs: string[];
  loading?: boolean;
}

const { width } = Dimensions.get("window");

const AppointmentsTemplate = () => {
  const [activeTab, setActiveTab] = useState(TABS.PENDING);
  const tabs = Object.values(TABS);

  const appointments = useQuery({
    queryKey: ["appointments", { page: 1, limit: 100, state: activeTab }],
    queryFn: async (input) => fetchMyAppointments(input.queryKey?.[1] as any),
  });

  console.log("Appointments data:", appointments?.data);

  const onRefresh = async () => {
    try {
      await appointments.refetch();
    } catch (error) {
      console.error("Error refreshing data:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      appointments.refetch();
    }, [appointments.refetch])
  );

  const refreshControl = (
    <RefreshControl refreshing={appointments.isLoading} onRefresh={onRefresh} />
  );

  const appointmentStatus = (status: TABS) => {
    return (
      appointments.data?.data?.filter(
        (appointment: IAppointmentApi) =>
          appointment.status === status?.toLowerCase()
      ) || []
    );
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
      default:
        return appointments.data?.data || [];
    }
  };

  const renderItem = ({ item }: { item: IAppointmentApi }) => {
    const { timeAvailability, status, appointmentStartAt } = item || {};
    const doctorDetails = timeAvailability?.doctorDetails;
    const user = doctorDetails?.users;

    return (
      <View key={item?.id} style={styles.appointmentCard}>
        <AppointmentCard
          appointmentDate={formatDateTime(appointmentStartAt) as string}
          appointmentStatus={status}
          hospitalName={doctorDetails?.clinicName as string}
          useFullWidth
          doctorName={
            user
              ? `Dr. ${user.firstName} ${user.lastName}`
              : "This Doctor not available."
          }
          id={item?.id}
          paymentStatus={status}
        />
      </View>
    );
  };

  const ListEmptyComponent = () => (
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
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={!appointments.isLoading ? ListEmptyComponent : null}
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
});
