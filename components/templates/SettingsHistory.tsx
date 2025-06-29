import { View, Text, StyleSheet, FlatList } from "react-native";
import React from "react";
import SettingsHistoryCard from "../misc/SettingsHistoryCard";
import TopNavigation from "../navigation/TopNavTabs";
import SearchInput from "../global/Inputs/SearchInput";
import { Href, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";

interface ITabData {
  id: string;
  title: string;
  date: string;
  lab: string;
  status: string;
}

interface Props {
  tabs: string[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  getActiveTabData: () => ITabData[];
  onPress?: () => void;
  historyType: "lab" | "prescriptions";
}

const SettingsHistoryScreen = (props: Props) => {
  const handleOnPress = (detail: ITabData) => {
    if (props.historyType === "lab") {
      router.push(ApplicationRoutes.LAB_TESTS.LAB_TEST_RESULT);
    }
  };

  return (
    <View style={styles.contentContainer}>
      <SearchInput wrapperStyle={styles.searchInput} />
      <TopNavigation
        tabs={props.tabs}
        activeTab={props.activeTab}
        setActiveTab={props.setActiveTab}
      >
        <FlatList
          data={props.getActiveTabData()}
          renderItem={({ item }) => (
            <SettingsHistoryCard
              testName={item.title}
              lab={item.lab}
              date={item.date}
              status={item.status}
              onPress={() => handleOnPress(item)}
            />
          )}
          keyExtractor={(item) => item.id}
        />
      </TopNavigation>
    </View>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: 20,
  },
  searchInput: {
    marginBottom: 20,
  },
});

export default SettingsHistoryScreen;
