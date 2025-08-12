import React, { useState, useMemo, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Pressable,
  Alert,
} from "react-native";
import CustomDatePicker from "@/molecules/Input/CustomDatePicker";
import { CalendarDay, DateType } from "react-native-ui-datepicker";
import AppointmentCard from "@/components/molecules/Appointments/AppointmentCard";
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/atoms/ThemedText";
import { DateTime } from "luxon";
import { LineBreak } from "@/components/LineBreak";
import { useQuery } from "@tanstack/react-query";
import { fetchMyAppointments } from "@/services/appointment.service";
import { Colors } from "@/constants/Colors";
import EmptyFallback from "@/components/global/EmptyFallback";
import { IAppointmentApi } from "@/interfaces/doctors";
import { formatDateTime } from "@/utils/general";
import { IPagination } from "@/interfaces/Pagination";

const lightColors = Colors.light;


interface HomeCalendarProps {
  selectedDate?: DateType;
  onSelectDate?: (date: DateType) => void;
}

const HomeCalendar: React.FC<HomeCalendarProps> = ({
  selectedDate: controlledSelectedDate,
  onSelectDate,
}) => {
  const [internalSelectedDate, setInternalSelectedDate] = useState<DateType>(
    controlledSelectedDate ?? new Date()
  );
  const selectedDate = controlledSelectedDate ?? internalSelectedDate;
  const { data: apptData } = useQuery<IPagination<IAppointmentApi> | null>({
    queryKey: ["my-appointment"],
    queryFn: () => fetchMyAppointments({ limit: 200, page: 1 }),
  });
  const appointments = useMemo<IAppointmentApi[]>(
    () => apptData?.data ?? [],
    [apptData]
  );

  // Track current visible month/year to style outside days
  const [viewMonth, setViewMonth] = useState<number>(DateTime.now().month);
  const [viewYear, setViewYear] = useState<number>(DateTime.now().year);

  const selectedDateAppointments = useMemo<IAppointmentApi[]>(() => {
    if (!selectedDate) return [];
    const d = DateTime.fromJSDate(new Date(selectedDate as string));
    return appointments.filter((a) => {
      const iso = a.appointmentStartAt || a.timeAvailability?.startDateTime;
      if (!iso) return false;
      const ad = DateTime.fromISO(iso);
      return ad.isValid && ad.hasSame(d, "day");
    });
  }, [selectedDate, appointments]);

  const isDateAvailable = (_date: DateType): boolean => true;

  const handleDateSelect = ({ date }: { date: DateType }) => {
    if (onSelectDate) onSelectDate(date);
    else setInternalSelectedDate(date);
  };

  const getAppointmentCountForDate = (date: DateType): number => {
    const d = DateTime.fromJSDate(new Date(date as string));
    if (!d.isValid) return 0;
    return appointments.reduce((acc, a) => {
      const iso = a.appointmentStartAt || a.timeAvailability?.startDateTime;
      const ad = iso ? DateTime.fromISO(iso) : null;
      return ad && ad.isValid && ad.hasSame(d, "day") ? acc + 1 : acc;
    }, 0);
  };

  // Custom Day cell with green dots indicating appointment counts
  const DayWithDots = (day: CalendarDay) => {
    const { date, isSelected, isToday } = day;
    const onPress = (day as any).onPress as (() => void) | undefined;
    const d = DateTime.fromJSDate(new Date(date as string));
    const isOutsideMonth = d.month !== viewMonth || d.year !== viewYear;
    const count = getAppointmentCountForDate(date);
    const showDots = count > 0;
    const isActive = selectedDate
      ? DateTime.fromJSDate(new Date(selectedDate as string)).hasSame(
          DateTime.fromJSDate(new Date(date as string)),
          "day"
        )
      : false;
    const dotsToShow = Math.min(count, 3);
    const dots = new Array(dotsToShow).fill(0);

    const handleDotDayPress = () => {
      // Ensure the clicked date becomes the active selection
      handleDateSelect({ date });
      if (onPress) onPress();
      const dateLabel = DateTime.fromJSDate(new Date(date as string)).toFormat(
        "cccc, MMM dd, yyyy"
      );
      Alert.alert(
        "Appointments",
        `${count} appointment${count > 1 ? "s" : ""} on ${dateLabel}`
      );
    };

    return (
      <Pressable
        style={styles.dayContainer}
        onPress={showDots ? handleDotDayPress : undefined}
        hitSlop={8}
      >
        <View
          style={[
            styles.dayButton,
            (isSelected || isActive) && styles.selectedDay,
            isToday && !(isSelected || isActive) && styles.todayDay,
          ]}
        >
          <Text
            style={[
              styles.dayText,
              (isSelected || isActive) && styles.selectedDayText,
              isToday && !(isSelected || isActive) && styles.todayDayText,
              isOutsideMonth && styles.disabledDayText,
            ]}
          >
            {DateTime.fromJSDate(new Date(date as string)).toFormat("d")}
          </Text>
        </View>
        {showDots && (
          <View
            style={[
              styles.appointmentDots,
              (isSelected || isActive) && styles.appointmentDotsActive,
            ]}
          >
            {dots.map((_, i) => (
              <View key={i} style={styles.dot} />
            ))}
          </View>
        )}
      </Pressable>
    );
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
            // Allow all dates selectable; show outside days to match UI
            showOutsideDays
            hideHeader={false}
            containerHeight={350}
            components={{ Day: DayWithDots as any }}
            onMonthChange={(m) => setViewMonth(m)}
            onYearChange={(y) => setViewYear(y)}
          />
        </View>

        <LineBreak />

        {/* Appointments List */}
        {selectedDate && selectedDateAppointments.length > 0 && (
          <View style={styles.appointmentsSection}>
            {selectedDateAppointments.map(
              (appointment: IAppointmentApi, index: number) => (
                <View
                  key={appointment.id}
                  style={styles.appointmentCardContainer}
                >
                  <AppointmentCard
                    id={appointment.id}
                    hospitalName={
                      (appointment.timeAvailability?.doctorDetails
                        ?.clinicName as string) || ""
                    }
                    appointmentDate={
                      (formatDateTime(
                        appointment.appointmentStartAt
                      ) as string) || ""
                    }
                    doctorName={
                      appointment.user
                        ? `${appointment.user.firstName ?? ""} ${
                            appointment.user.lastName ?? ""
                          }`.trim() || "Patient"
                        : "Patient"
                    }
                    appointmentStatus={appointment.status}
                    paymentStatus={appointment.status}
                    tagText={appointment.notes || undefined}
                    useFullWidth={true}
                  />
                </View>
              )
            )}
          </View>
        )}

        {/* No Appointments Message */}
        {selectedDate &&
          selectedDateAppointments.length === 0 &&
          isDateAvailable(selectedDate) && (
            <EmptyFallback
              title=" No appointments scheduled for this date"
              message=" This date is available for new appointments"
            />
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
    // flex: 1,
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
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 12,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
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
  // Custom day component styles
  dayContainer: {
    alignItems: "center",
    justifyContent: "center",
  width: 44,
  height: 48,
    position: "relative",
  },
  dayButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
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
    color: "#C6C6C6",
  },
  appointmentDots: {
    flexDirection: "row",
    position: "absolute",
  bottom: 4,
    gap: 3,
  },
  appointmentDotsActive: {
  bottom: 0,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: Colors.GREEN.ELEVEN,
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
});

export default HomeCalendar;
