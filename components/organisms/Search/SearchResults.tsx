import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import ScreenSection from "@/components/global/ScreenSection";
import HospitalSearchResults from "@/components/molecules/Search/HospitalSearchResults";
import DoctorsList from "../Patients/PatientList";
import { useLocalSearchParams } from "expo-router";
import PharmaciesAndSearch from "../Appointments/Prescriptions/PharmaciesAndSearch";
import LabsAndSearch from "../Appointments/Lab-tests/LabsAndSearch";
import { searchCategory } from "@/components/global/Inputs/SearchInput";
import PatientsList from "../Patients/PatientList";

const SearchResults = () => {
  const globalSearch = useLocalSearchParams();
  const searchQuery = (globalSearch?.search as string) || "";
  const [category, setCategory] = useState<any>(null);

  React.useEffect(() => {
    if (globalSearch?.category) {
      const data = searchCategory?.find(
        (cat) => cat.category === globalSearch?.category,
      ) as any;
      setCategory(data);
    }
  }, [globalSearch]);

  const layout = !category ? "horizontal" : "vertical";
  return (
    <View style={styles.container}>
      {(!category || category?.category === "doctors") && (
        <ScreenSection sectionTitle="Doctors">
          <PatientsList
            layout={layout}
            dataSource="search"
            showSearch={false}
            searchQuery={searchQuery}
            isAll={!category}
          />
        </ScreenSection>
      )}

      {(!category || category?.category === "labs") && (
        <ScreenSection sectionTitle="Labs">
          <LabsAndSearch
            isAll={!category}
            dataSource="search"
            searchQuery={searchQuery}
            showSearch={false}
            layout={layout}
          />
        </ScreenSection>
      )}

      {(!category || category?.category === "pharmacy") && (
        <ScreenSection sectionTitle="Pharmacies">
          <PharmaciesAndSearch
            isAll={!category}
            dataSource="search"
            searchQuery={searchQuery}
            showSearch={false}
            layout={layout}
          />
          {/* <PharmacySearchResults dataSource="search" searchQuery={searchQuery} /> */}
        </ScreenSection>
      )}

      {(!category || category?.category === "hospital") && (
        <ScreenSection sectionTitle="Hospitals">
          <HospitalSearchResults isAll={!category} layout={layout} />
        </ScreenSection>
      )}
    </View>
  );
};

export default SearchResults;

const styles = StyleSheet.create({
  container: {
    gap: 20,
  },
});
