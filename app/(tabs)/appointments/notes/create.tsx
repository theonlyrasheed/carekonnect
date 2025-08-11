import { View, Text } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import CreateNote from "@/components/templates/appointments/notes/create-note";

const AddNoteScreen = () => {
  return (
    <CustomSafeArea>
      <CreateNote />
    </CustomSafeArea>
  );
};

export default AddNoteScreen;
