import { View, StyleSheet, ScrollView } from "react-native";
import AddAppointmentButton from "@/components/atoms/Appointments/AddAppointmentButton";
import BookAppointmentModal from "@/components/organisms/Appointments/BookAppointmentModal";
import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import React from "react";
import CustomSafeArea from "@/components/CustomSafeArea";
import AppointmentsTemplate from "@/components/templates/Tabs/AppointmentsNew";

export default function Index() {
  const [isAppointmentOptionsModalOpen, setIsAppointmentModalOptionsOpen] =
    useState(false);

  useFocusEffect(
    useCallback(() => {
      // This effect runs when the screen comes into focus
      setIsAppointmentModalOptionsOpen(false);
      return () => {
        // This runs when the screen goes out of focus
        setIsAppointmentModalOptionsOpen(false);
      };
    }, [])
  );

  return (
    <CustomSafeArea removeTopSpacing>
      <>
        <View style={styles.container}>
          <AppointmentsTemplate />
        </View>
      </>
      <AddAppointmentButton
        onPress={() => setIsAppointmentModalOptionsOpen(true)}
      />

      <BookAppointmentModal
        isOpen={isAppointmentOptionsModalOpen}
        setIsOpen={setIsAppointmentModalOptionsOpen}
      />
    </CustomSafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
});
