import React, { Dispatch, SetStateAction } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Colors } from "@/constants/Colors";
import { formatISODate } from "@/utils/general";

interface Props {
  selectedDate: string | null;
  setSelectedDate: Dispatch<SetStateAction<string | null>>;
  dates: string[];
}

export default function SelectDate({
  selectedDate,
  setSelectedDate,
  dates,
}: Props) {
  const appointmentDates = () => {
    if (!dates || !dates.length) return;
    const datesArr = dates?.map((date) => ({
      day: formatISODate(date, "EEE"), // Day of the week (e.g., Mon, Tue)
      date: formatISODate(date, "dd"), // Date (e.g., 01)
      month: formatISODate(date, "LLL"), // Month (e.g., Apr)
      fullDate: formatISODate(date, "yyyy-MM-dd"),
      year: formatISODate(date, 'yyyy')
    }));
    return datesArr;
  };

  return (
    <View style={styles.datesContainer}>
      {appointmentDates()?.map(({ date, day, fullDate, month, year }) => (
        <TouchableOpacity
          key={date + day + year}
          style={[
            styles.dateButton,
            selectedDate === fullDate && styles.selectedDate,
          ]}
          onPress={() => setSelectedDate(fullDate)}
        >
          <Text style={styles.dayText}>{day} {date}</Text>
          <Text
            style={[
              styles.dateText,
              selectedDate === fullDate && styles.selectedText,
            ]}
          >
            {month} {year}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  datesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  dateButton: {
    minWidth: 60,
    minHeight: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  selectedDate: {
    backgroundColor: Colors.OTHERS.BASILISK_LIZARD,
    borderColor: "blue",
  },
  dayText: {
    fontSize: 12,
    color: Colors.light.text,
    marginBottom: 5,
    fontWeight: "500",
  },
  dateText: {
    fontSize: 12,
    color: Colors.light.text,
    fontWeight: "500",
  },
  selectedText: {},
});
