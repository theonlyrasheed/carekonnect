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
import BenefitsCoveredList from "@/components/molecules/benefits/BenefitsCoveredList";
import BenefitsNotCoveredList from "@/components/molecules/benefits/BenefitsNotCoveredList";
import BenefitsApprovedList from "@/components/molecules/benefits/BenefitsApprovedList";

enum TABS {
  COVERED = "Covered",
  NOT_COVERED = "Not Covered",
  APPROVED = "Approved",
}

interface HealthBenefitTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  refresh: React.ReactNode;
  tabs: string[];
  loading?: boolean;
}
const { height, width } = Dimensions.get("window");

const HealthBenefitTabs: React.FC<HealthBenefitTabsProps> = (props) => {
  const getActiveTabData = () => {
    switch (props.activeTab) {
        case TABS.COVERED:
            return <BenefitsCoveredList/>;

        case TABS.NOT_COVERED:
            return <BenefitsNotCoveredList/>;
    
        default:
            return <BenefitsApprovedList/>;
    }
  };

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
          {getActiveTabData()}
        </ContainerScrollView>
      </TopNavigation>
    </View>
  );
};

export default HealthBenefitTabs;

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
