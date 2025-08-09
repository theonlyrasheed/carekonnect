import { View, StyleSheet } from "react-native";
import React, { useState } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import TopNavigation from "@/components/navigation/TopNavTabs";
import Spacer from "@/components/global/Spacer";
import { isTablet } from "@/utils/general";
// import DoctorsList from "@/components/organisms/Doctors/PatientList";
import SearchInput from "@/components/global/Inputs/SearchInput";
import PatientsList from "@/components/organisms/Patients/PatientList";
import PatientMedicalHistory from "@/components/organisms/Patients/MedicalHistory";

export enum TABS {
  ALL_PATIENTS = "all",
  RECENT = "recent",
}

export const TAB_LABELS = {
  [TABS.ALL_PATIENTS]: "All Patients",
  [TABS.RECENT]: "Recent",
};

const AllDoctorsScreen = () => {
  const [activeTab, setActiveTab] = useState<TABS>(TABS.ALL_PATIENTS);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (text: string) => {
    setSearchQuery(text);
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <Spacer space={30} />
          <SearchInput
            wrapperStyle={
              isTablet()
                ? { ...styles.searchInput, ...styles.tabletSearchInput }
                : styles.searchInput
            }
            placeholder="Search for Patients"
            onChange={handleSearchChange}
            value={searchQuery}
          />
        </View>

        <TopNavigation
          tabs={Object.values(TAB_LABELS)}
          activeTab={TAB_LABELS[activeTab]}
          setActiveTab={(tab) =>
            setActiveTab(
              Object.keys(TAB_LABELS).find(
                (key) => TAB_LABELS[key as TABS] === tab
              ) as TABS
            )
          }
          wrapperStyle={isTablet() ? styles.tabletNavigation : undefined}
        >
          <View style={{ marginBottom: 10 }} />
        </TopNavigation>
        <PatientsList
          layout="vertical"
          showSearch={false}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          numColumns={isTablet() ? 4 : 2}
        />
      </View>
      <PatientMedicalHistory />
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gridContainer: {
    paddingHorizontal: isTablet() ? 16 : 8,
  },
  searchContainer: {
    paddingHorizontal: 20,
  },
  searchInput: {
    marginBottom: 20,
  },
  tabletSearchInput: {
    maxWidth: 500,
    alignSelf: "center",
    marginBottom: 30,
  },
  tabletNavigation: {
    paddingHorizontal: 16,
  },
});

export default AllDoctorsScreen;
