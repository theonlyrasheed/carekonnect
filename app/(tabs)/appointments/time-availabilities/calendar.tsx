import { View, Text } from "react-native";
import React from "react";
import CustomDatePicker from "@/molecules/Input/CustomDatePicker";
import { Colors } from "@/constants/Colors";

const CalendarScreen = () => {
  return (
    <View>
      <CustomDatePicker
        mode="single"
        initialView="month"
        // value={selectedDate}
        showOutsideDays={false}
        minDate={new Date()}
        customStyles={{
          selected: {
            backgroundColor: Colors.GREEN.ELEVEN,
            borderRadius: 8,
          },
          selected_label: {
            color: Colors.light.white,
          },
        }}
      />
    </View>
  );
};

export default CalendarScreen;
