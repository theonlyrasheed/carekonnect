import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import ScreenSection from "@/components/global/ScreenSection";
import SearchInput from "@/components/global/Inputs/SearchInput";
import Spacer from "@/components/global/Spacer";
import PatientMedicalHistory, {
  MedicalHistoryItem,
} from "@/components/organisms/Patients/MedicalHistory";
import { DateTime } from "luxon";
import { Colors } from "@/constants/Colors";

const allMocks: MedicalHistoryItem[] = [
  {
    id: "apt-1",
    date: DateTime.now().plus({ days: 2 }).toISO() as string,
    doctorName: "Dr. Aremu Tosin",
    diagnosis: "Headache",
    treatment: "Lifestyle changes",
    status: "upcoming",
  },
  {
    id: "apt-2",
    date: DateTime.now().minus({ days: 7 }).toISO() as string,
    doctorName: "Dr. Aremu Tosin",
    diagnosis: "Headache",
    treatment: "Lifestyle changes",
    status: "completed",
  },
  {
    id: "apt-3",
    date: DateTime.now().minus({ days: 14 }).toISO() as string,
    doctorName: "Dr. Julian Takit",
    diagnosis: "Hypertension",
    treatment: "ACE inhibitors",
    status: "completed",
  },
];

export default function MedicalHistoryScreen() {
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allMocks;
    return allMocks.filter((item) => {
      return (
        item.doctorName.toLowerCase().includes(q) ||
        item.diagnosis.toLowerCase().includes(q) ||
        item.treatment.toLowerCase().includes(q)
      );
    });
  }, [query]);

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <ScreenSection
          sectionTitle="Medical History"
          link={{ text: "Back", previous: true, href: "/(tabs)/home" as any }}
        >
          <View />
        </ScreenSection>

        <Spacer space={8} />

        <SearchInput
          placeholder="Search for Appointments"
          wrapperStyle={styles.search}
          onChange={(text) => setQuery(text || "")}
          onSearch={(text) => setQuery(text || "")}
          onSubmit={(text) => setQuery(text || "")}
        />

        <Spacer space={12} />

        <PatientMedicalHistory items={filtered} />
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
