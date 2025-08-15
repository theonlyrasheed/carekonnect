import React from "react";
import { View, StyleSheet } from "react-native";
import CustomSafeArea from "@/components/CustomSafeArea";
import Spacer from "@/components/global/Spacer";
import { Colors } from "@/constants/Colors";
import Button from "@/components/global/Button";
import LabTestCard, {
  LabTestStatus,
} from "@/components/organisms/Appointments/LabTests/LabTestCard";
import { useQuery } from "@tanstack/react-query";
import { fetchLaboratoryTestsById } from "@/services/laboratories.service";
import { useLocalSearchParams } from "expo-router";

const mockLabTests = [
  {
    id: "1",
    title: "Complete Blood Count",
    subtitle: "MedTrust Diagnostics",
    date: "Nov. 3, 2024",
    status: "Pending" as LabTestStatus,
  },
  {
    id: "2",
    title: "Blood Sugar Test",
    subtitle: "MedTrust Diagnostics",
    date: "Nov. 3, 2024",
    status: "Completed" as LabTestStatus,
  },
  {
    id: "3",
    title: "Kidney Function Test",
    subtitle: "MedTrust Diagnostics",
    date: "Nov. 3, 2024",
    status: "Completed" as LabTestStatus,
  },
  {
    id: "4",
    title: "Liver Function Test",
    subtitle: "MedTrust Diagnostics",
    date: "Nov. 3, 2024",
    status: "Pending" as LabTestStatus,
  },
  {
    id: "5",
    title: "Liver Function Test",
    subtitle: "MedTrust Diagnostics",
    date: "Nov. 3, 2024",
    status: "Completed" as LabTestStatus,
  },
  {
    id: "6",
    title: "Liver Function Test",
    subtitle: "MedTrust Diagnostics",
    date: "Nov. 3, 2024",
    status: "Completed" as LabTestStatus,
  },
];

const LabTestsIndex = () => {
  const { labId } = useLocalSearchParams();

  const result = useQuery({
    queryKey: ["labTests"],
    queryFn: () => fetchLaboratoryTestsById(labId as string),
  });

  console.log("results", result);

  return (
    <CustomSafeArea removeTopSpacing>
      <View style={styles.container}>
        {/* <Spacer space={12} />
        <Button text="Create New Test" variant="secondary" onPress={() => {}} /> */}
        <Spacer space={16} />
        {mockLabTests.map((test) => (
          <LabTestCard
            key={test.id}
            title={test.title}
            subtitle={test.subtitle}
            date={test.date}
            status={test.status}
          />
        ))}
      </View>
    </CustomSafeArea>
  );
};

export default LabTestsIndex;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: Colors.OTHERS.mainBackground,
    flex: 1,
  },
});
