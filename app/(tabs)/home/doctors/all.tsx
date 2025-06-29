import { View, StyleSheet } from "react-native";
import React, { useState } from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import TopNavigation from "@/components/navigation/TopNavTabs";
import Spacer from "@/components/global/Spacer";
import { isTablet } from "@/utils/general";
import DoctorsList from "@/components/organisms/Doctors/DoctorsList";
import SearchInput from "@/components/global/Inputs/SearchInput";

export enum TABS {
  ALL_DOCTORS = "all",
  MOST_VISITED = "most_visited",
  RECENT = "recent",
}

export const TAB_LABELS = {
  [TABS.ALL_DOCTORS]: "All Doctors",
  [TABS.MOST_VISITED]: "Most Visited",
  [TABS.RECENT]: "Recent",
};

const AllDoctorsScreen = () => {
  const [activeTab, setActiveTab] = useState<TABS>(TABS.ALL_DOCTORS);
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
            placeholder="Search for Doctors"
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
        <DoctorsList
          layout="vertical"
          showSearch={false}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          numColumns={isTablet() ? 4 : 2}
        />
      </View>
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
