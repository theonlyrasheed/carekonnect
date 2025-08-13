import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import SearchInput from "@/components/global/Inputs/SearchInput";
import Spacer from "@/components/global/Spacer";
import PatientMedicalHistory from "@/components/organisms/Patients/MedicalHistory";
import { Colors } from "@/constants/Colors";
import { useLocalSearchParams } from "expo-router";
import EmptyFallback from "@/components/global/EmptyFallback";

export default function MedicalHistoryScreen() {
  const [query, setQuery] = React.useState("");
  const params = useLocalSearchParams<{ patientId?: string }>();
  const userId = (params.patientId || "") as string;


  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Spacer space={8} />

        <SearchInput
          placeholder="Search for Appointments"
          wrapperStyle={styles.search}
          onChange={(text) => setQuery(text || "")}
          onSearch={(text) => setQuery(text || "")}
          onSubmit={(text) => setQuery(text || "")}
        />

        <Spacer space={12} />

        {userId ? (
          <PatientMedicalHistory patientUserId={userId} query={query} />
        ) : (
          <EmptyFallback
            title="No patient selected"
            message="This page needs a patient id to load medical history."
          />
        )}
        <Spacer space={40} />
      </ScrollView>
    </CustomSafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.OTHERS.mainBackground,
  },
  search: {
    backgroundColor: Colors.OTHERS.FALLING_SNOW,
    borderColor: Colors.OTHERS.SILENT_STORM,
  },
});
