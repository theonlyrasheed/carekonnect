import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Alert,
  Pressable,
} from "react-native";
import CustomDatePicker from "@/molecules/Input/CustomDatePicker";
import { DateType } from "react-native-ui-datepicker";
import { IAppointment, IAppointmentStatus } from "@/interfaces/appointments";
import AppointmentCard from "@/components/molecules/Appointments/AppointmentCard";
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/atoms/ThemedText";
import { DateTime } from "luxon";
import { LineBreak } from "@/components/LineBreak";
import { useQuery } from "@tanstack/react-query";
import { fetchMyAppointments } from "@/services/appointment.service";
import { Colors } from "@/constants/Colors";

const lightColors = Colors.light;
const { width } = Dimensions.get("screen");

// Mock data for doctor's available dates (replace with actual service call)
const mockAvailableDates = [
  "2025-06-30",
  "2025-07-01",
  "2025-07-02",
  "2025-07-03",
  "2025-07-07",
  "2025-07-08",
  "2025-07-09",
  "2025-07-10",
  "2025-07-14",
  "2025-07-15",
  "2025-07-16",
  "2025-07-17",
  "2025-07-21",
  "2025-07-22",
  "2025-07-23",
];

// Mock appointments data (replace with actual service call)
const mockAppointments: Record<string, IAppointment[]> = {
  "2025-06-30": [
    {
      id: "1",
      hospitalName: "City General Hospital",
      appointmentDate: "2025-06-30 09:00 AM",
      appointmentStartAt: "09:00",
      doctorName: "Dr. Sarah Johnson",
      firstName: "John",
      lastName: "Doe",
      appointmentStatus: "confirmed" as IAppointmentStatus,
      paymentStatus: "paid",
    },
    {
      id: "2",
      hospitalName: "Metro Health Center",
      appointmentDate: "2025-06-30 02:30 PM",
      appointmentStartAt: "14:30",
      doctorName: "Dr. Michael Chen",
      firstName: "Jane",
      lastName: "Smith",
      appointmentStatus: "pending" as IAppointmentStatus,
      paymentStatus: "unpaid",
    },
  ],
  "2025-07-01": [
    {
      id: "3",
      hospitalName: "Wellness Clinic",
      appointmentDate: "2025-07-01 10:15 AM",
      appointmentStartAt: "10:15",
      doctorName: "Dr. Emily Rodriguez",
      firstName: "Robert",
      lastName: "Wilson",
      appointmentStatus: "upcoming" as IAppointmentStatus,
      paymentStatus: "paid",
    },
  ],
  "2025-07-02": [
    {
      id: "4",
      hospitalName: "Family Care Center",
      appointmentDate: "2025-07-02 11:00 AM",
      appointmentStartAt: "11:00",
      doctorName: "Dr. David Brown",
      firstName: "Lisa",
      lastName: "Anderson",
      appointmentStatus: "confirmed" as IAppointmentStatus,
      paymentStatus: "paid",
    },
    {
      id: "5",
      hospitalName: "Specialist Medical Group",
      appointmentDate: "2025-07-02 03:45 PM",
      appointmentStartAt: "15:45",
      doctorName: "Dr. Jennifer Lee",
      firstName: "Mark",
      lastName: "Taylor",
      appointmentStatus: "confirmed" as IAppointmentStatus,
      paymentStatus: "paid",
    },
  ],
};

const HomeCalendar = () => {
  const [selectedDate, setSelectedDate] = useState<DateType>(); // Get appointments for selected date
  const selectedDateAppointments = useMemo(() => {
    if (!selectedDate) return [];
    const dateKey = DateTime.fromJSDate(
      new Date(selectedDate as string)
    ).toFormat("yyyy-MM-dd");
    return mockAppointments[dateKey] || [];
  }, [selectedDate]);

  // Check if a date has appointments/is available
  const isDateAvailable = (date: DateType): boolean => {
    const dateKey = DateTime.fromJSDate(new Date(date as string)).toFormat(
      "yyyy-MM-dd"
    );
    return mockAvailableDates.includes(dateKey);
  };

  // Handle date selection
  const handleDateSelect = ({ date }: { date: DateType }) => {
    setSelectedDate(date);
    const dateKey = DateTime.fromJSDate(new Date(date as string)).toFormat(
      "yyyy-MM-dd"
    );

    if (!isDateAvailable(date)) {
      Alert.alert(
        "Unavailable Date",
        "No appointments are available for the selected date.",
        [{ text: "OK" }]
      );
      return;
    }

    // Optional: Fetch appointments for the selected date
    // You can replace this with actual API call
    console.log(
      `Selected date: ${dateKey}, Appointments: ${selectedDateAppointments.length}`
    );
  };

  const formatSelectedDate = (date: DateType) => {
    return DateTime.fromJSDate(new Date(date as string)).toFormat(
      "cccc, MMMM d, yyyy"
    );
  };

  const getAppointmentCountForDate = (date: DateType): number => {
    const dateKey = DateTime.fromJSDate(new Date(date as string)).toFormat(
      "yyyy-MM-dd"
    );
    return mockAppointments[dateKey]?.length || 0;
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.calendarContainer}>
          <CustomDatePicker
            mode="single"
            value={selectedDate}
            onChange={handleDateSelect}
            minDate={new Date()}
            enabledDates={isDateAvailable}
            customStyles={{
              selected: {
                backgroundColor: Colors.GREEN.ELEVEN,
                // borderColor: Colors.GREEN.ELEVEN,
                borderRadius: 8,
              },
              selected_label: {
                color: Colors.light.white,
                fontWeight: "600",
              },
              today: {
                borderColor: Colors.GREEN.ELEVEN,
                borderWidth: 1,
              },
              today_label: {
                color: Colors.OTHERS.DARK_CHARCOAL,
                fontWeight: "500",
              },
              disabled: {
                // backgroundColor: "transparent",
                // opacity: 0.3,
              },
              disabled_label: {
                color: "#999",
              },

              // Style for weekday headers
              weekdays: {
                backgroundColor: "transparent",
                color: "red",
              },
              weekdays_label: {
                // color: Colors.OTHERS.DARK_CHARCOAL,
                color: "red",
                fontWeight: "500",
                fontSize: 14,
              },
              // Style for regular day labels - This should make all day text visible
              day_label: {
                color: Colors.OTHERS.DARK_CHARCOAL,
                fontWeight: "400",
                fontSize: 16,
              },
              // Style for the calendar container
              calendar: {
                backgroundColor: "transparent",
              },
              // Style for available days with appointments (add dots indicator)
              day: (date: any) => {
                const hasAppointments =
                  getAppointmentCountForDate(date.date) > 0 &&
                  isDateAvailable(date.date);
                return {
                  position: "relative",
                  backgroundColor: "transparent",
                  ...(hasAppointments
                    ? {
                        // Container for the day with dots
                      }
                    : {}),
                };
              },
            }}
            showOutsideDays={false}
            hideHeader={false}
            containerHeight={350}
          />
        </View>

        <LineBreak />

        {/* Appointments List */}
        {selectedDate && selectedDateAppointments.length > 0 && (
          <View style={styles.appointmentsSection}>
            {selectedDateAppointments.map((appointment, index) => (
              <View
                key={appointment.id}
                style={styles.appointmentCardContainer}
              >
                <AppointmentCard
                  id={appointment.id}
                  hospitalName={appointment.hospitalName}
                  appointmentDate={appointment.appointmentDate}
                  doctorName={appointment.doctorName}
                  appointmentStatus={appointment.appointmentStatus}
                  paymentStatus={
                    appointment.paymentStatus as IAppointmentStatus
                  }
                  useFullWidth={true}
                />
              </View>
            ))}
          </View>
        )}

        {/* No Appointments Message */}
        {selectedDate &&
          selectedDateAppointments.length === 0 &&
          isDateAvailable(selectedDate) && (
            <View style={styles.noAppointmentsContainer}>
              <ThemedText style={styles.noAppointmentsText}>
                No appointments scheduled for this date
              </ThemedText>
              <ThemedText style={styles.noAppointmentsSubtext}>
                This date is available for new appointments
              </ThemedText>
            </View>
          )}

        {/* Unavailable Date Message */}
        {selectedDate && !isDateAvailable(selectedDate) && (
          <View style={styles.unavailableContainer}>
            <ThemedText style={styles.unavailableText}>
              Doctor is not available on this date
            </ThemedText>
          </View>
        )}
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: lightColors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: lightColors.text,
    opacity: 0.7,
  },
  calendarContainer: {
    marginHorizontal: 16,
    backgroundColor: lightColors.white,
    borderRadius: 12,
    padding: 16,
  },
  selectedDateContainer: {
    margin: 16,
    padding: 16,
    backgroundColor: lightColors.white,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: lightColors.primary,
  },
  selectedDateTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: lightColors.text,
    marginBottom: 8,
  },
  appointmentStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  appointmentCount: {
    fontSize: 14,
    color: lightColors.text,
    fontWeight: "500",
  },
  availableBadge: {
    backgroundColor: lightColors.primary2,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  availableText: {
    fontSize: 12,
    color: lightColors.primary,
    fontWeight: "600",
  },
  appointmentsSection: {
    margin: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: lightColors.text,
    marginBottom: 12,
  },
  appointmentCardContainer: {
    marginBottom: 12,
  },
  noAppointmentsContainer: {
    margin: 16,
    padding: 20,
    backgroundColor: lightColors.secondary1,
    borderRadius: 8,
    alignItems: "center",
  },
  noAppointmentsText: {
    fontSize: 16,
    color: lightColors.text,
    fontWeight: "500",
    marginBottom: 4,
  },
  noAppointmentsSubtext: {
    fontSize: 14,
    color: lightColors.text,
    opacity: 0.7,
  },
  unavailableContainer: {
    margin: 16,
    padding: 20,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    alignItems: "center",
  },
  unavailableText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "500",
  },
  legendContainer: {
    margin: 16,
    padding: 16,
    backgroundColor: lightColors.white,
    borderRadius: 8,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: lightColors.text,
    marginBottom: 12,
  },
  legendItems: {
    gap: 8,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  legendText: {
    fontSize: 14,
    color: lightColors.text,
  },
  // Custom day component styles
  dayContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
    position: "relative",
  },
  dayButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  selectedDay: {
    backgroundColor: Colors.GREEN.ELEVEN,
  },
  todayDay: {
    borderColor: Colors.GREEN.ELEVEN,
    borderWidth: 1,
  },
  disabledDay: {
    backgroundColor: "transparent",
    opacity: 0.3,
  },
  dayText: {
    fontSize: 16,
    fontWeight: "400",
    color: Colors.OTHERS.DARK_CHARCOAL,
  },
  selectedDayText: {
    color: lightColors.white,
    fontWeight: "600",
  },
  todayDayText: {
    color: Colors.OTHERS.DARK_CHARCOAL,
    fontWeight: "500",
  },
  disabledDayText: {
    color: "#999",
  },
  appointmentDots: {
    flexDirection: "row",
    position: "absolute",
    bottom: 2,
    gap: 2,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: Colors.GREEN.ELEVEN,
  },
  // Weekday styles
  weekdayContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 32,
  },
  weekdayText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.OTHERS.DARK_CHARCOAL,
  },
  // Legend styles
  legendItemWithDots: {
    position: "relative",
    alignItems: "center",
  },
  legendDots: {
    flexDirection: "row",
    position: "absolute",
    bottom: -2,
    gap: 1,
  },
  legendDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "transparent",
    borderWidth: 0.5,
    borderColor: Colors.GREEN.ELEVEN,
  },
});

export default HomeCalendar;
