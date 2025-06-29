import { View } from "react-native";
import React, { useState } from "react";
import { StyleSheet } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import LabsAndSearch from "@/components/organisms/Appointments/Lab-tests/LabsAndSearch";
import Spacer from "@/components/global/Spacer";

const LabsScreen = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <CustomSafeArea removeTopSpacing>
      <View style={styles.container}>
        <Spacer space={20} />
        <LabsAndSearch
          onSearchQueryChange={setSearchQuery}
          searchQuery={searchQuery}
          dataSource={searchQuery.length > 0 ? 'search' : 'both'}
        />
      </View>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  contentContainer: {},
  searchInput: {
    marginBottom: 37,
  },
});

export default LabsScreen;
