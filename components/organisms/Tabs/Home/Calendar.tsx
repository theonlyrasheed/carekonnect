import React, { useState, useMemo } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import CustomDatePicker from "@/molecules/Input/CustomDatePicker";
import { CalendarDay, DateType } from "react-native-ui-datepicker";
import { ThemedView } from "@/components/ThemedView";
import { DateTime } from "luxon";
import { LineBreak } from "@/components/LineBreak";
import { useQuery } from "@tanstack/react-query";
import { fetchMyAppointments } from "@/services/appointment.service";
import { Colors } from "@/constants/Colors";
import { IAppointmentApi } from "@/interfaces/doctors";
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
    () => apptData?.data?.filter((appt) => appt.status === "upcoming") ?? [],
    [apptData]
  );

  // Track current visible month/year to style outside days
  const [viewMonth, setViewMonth] = useState<number>(DateTime.now().month);
  const [viewYear, setViewYear] = useState<number>(DateTime.now().year);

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
    const { date, isSelected } = day;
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
      handleDateSelect({ date });
      if (onPress) onPress();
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
          ]}
        >
          <Text
            style={[
              styles.dayText,
              (isSelected || isActive) && styles.selectedDayText,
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
      </ScrollView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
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
  dayText: {
    fontSize: 16,
    fontWeight: "400",
    color: Colors.OTHERS.DARK_CHARCOAL,
  },
  selectedDayText: {
    color: lightColors.white,
    fontWeight: "600",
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
});

export default HomeCalendar;
