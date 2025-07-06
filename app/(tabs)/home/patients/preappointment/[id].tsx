import { StyleSheet, ScrollView, View } from "react-native";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import PreAppointmentDetails from "@/components/templates/appointments/PreAppointmentDetails";
import { useLocalSearchParams } from "expo-router";

const PreAppointmentScreen = () => {
  const { id } = useLocalSearchParams();

  return (
    <CustomSafeArea>
      <View style={styles.container}>
        <PreAppointmentDetails appointmentId={id as string} />
      </View>
    </CustomSafeArea>
  );
};

export default PreAppointmentScreen;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // justifyContent: "center",
    // alignItems: "center",
    // paddingHorizontal: 20,
  },
});
