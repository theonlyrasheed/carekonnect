import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import TitleText from "../atoms/Doctor/TitleText";
import { Colors } from "@/constants/Colors";

interface Props {
  selectedDuration: number;
  setSelectedDuration: (duration: number) => void;
}
const AppointmentDuration = (props: Props) => {
  const appointmentDurations = [
    { id: "1", duration: 15 },
    { id: "2", duration: 30 },
    { id: "3", duration: 45 },
    { id: "4", duration: 60 },
    { id: "5", duration: 90 },
  ];

  return (
    <View>
      <TitleText title="Appointment Duration" />
      <View style={styles.durationContainer}>
        {appointmentDurations.map((item, index) => (
          <TouchableOpacity
            key={item.id || index}
            onPress={() => props.setSelectedDuration(item.duration)}
          >
            <Text
              style={[
                styles.duration,
                item.duration === props.selectedDuration &&
                  styles.activeDuration,
              ]}
            >
              {item.duration} mins
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  durationContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  duration: {
    padding: 15,
    backgroundColor: Colors.light.white,
    borderRadius: 8,
  },
  activeDuration: {
    backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
  },
});

export default AppointmentDuration;
