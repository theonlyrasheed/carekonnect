import { StyleSheet } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { getHeaderOptions } from "../_layout";

const CreateAppointmentLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          ...getHeaderOptions("Schedule Appointment"),
        }}
      />
      <Stack.Screen
        name="calendar"
        options={getHeaderOptions("Schedule Appointment")}
      />
      <Stack.Screen
        name="created-successfully"
        options={getHeaderOptions("Scheduled Appointment")}
      />
    </Stack>
  );
};

const styles = StyleSheet.create({
  headerStyle: {
    backgroundColor: Colors.light.background,
    borderBottomWidth: 0,
  },
  headerTitleStyle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
});

export default CreateAppointmentLayout;
