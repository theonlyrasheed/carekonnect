import { View, Text } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import CreateNote from "@/components/templates/appointments/notes/create-note";
import { useLocalSearchParams } from "expo-router";

const AddNoteScreen = () => {
  const { appointmentId, patientId } = useLocalSearchParams<{
    appointmentId?: string;
    patientId?: string;
  }>();

  return (
    <CustomSafeArea removeTopSpacing>
      <CreateNote appointmentId={appointmentId} patientId={patientId} />
    </CustomSafeArea>
  );
};

export default AddNoteScreen;
