import { View, Text } from "react-native";
import React, { useMemo } from "react";
import DetailsLayoutItem from "@/components/global/DetailsLayout/DetailsLayoutItem";
import { useLocalSearchParams } from "expo-router";

const PreviewPrescriptionScreen = () => {
  const params = useLocalSearchParams<{
    id?: string;
    drugName?: string;
    dosage?: string;
    frequency?: string;
    duration?: string;
    quantity?: string;
    notes?: string;
  }>();

  const prescriptionSummary = useMemo(
    () => [
      { label: "Drug Name", value: params.drugName || "" },
      { label: "Dosage", value: params.dosage || "" },
      { label: "Frequency", value: params.frequency || "" },
      { label: "Duration", value: params.duration || "" },
      { label: "Quantity", value: params.quantity || "" },
      { label: "Notes", value: params.notes || "" },
    ],
    [params]
  );

  return (
    <View>
      {prescriptionSummary.map((pres) => (
        <DetailsLayoutItem
          key={pres.label}
          label={pres.label}
          value={pres.value}
        />
      ))}
    </View>
  );
};

export default PreviewPrescriptionScreen;
