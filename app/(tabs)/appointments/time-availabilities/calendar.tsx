import {
  View,
  StyleSheet,
  ScrollView,
  FlatList,
  Text,
  Pressable,
} from "react-native";
import React, { useMemo, useState } from "react";
import CustomDatePicker from "@/molecules/Input/CustomDatePicker";
import CustomSafeArea from "@/components/CustomSafeArea";
import Spacer from "@/components/global/Spacer";
import SearchInput from "@/components/global/Inputs/SearchInput";
import AppointmentCard from "@/components/molecules/Appointments/AppointmentCard";
import { useQuery } from "@tanstack/react-query";
import { fetchMyAppointments } from "@/services/appointment.service";
import { formatDateTime } from "@/utils/general";
import { RelativePathString, router } from "expo-router";
import ApplicationRoutes from "@/config/routes";
import useAppStore from "@/store/zustand/app.zustand";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import EmptyFallback from "@/components/global/EmptyFallback";
import { CalendarDay, DateType } from "react-native-ui-datepicker";
import { DateTime } from "luxon";
import { Colors } from "@/constants/Colors";

const CalendarScreen = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<DateType>(new Date());
  const [viewMonth, setViewMonth] = useState<number>(DateTime.now().month);
  const [viewYear, setViewYear] = useState<number>(DateTime.now().year);

  const appointmentsQuery = useQuery({
    queryKey: ["my-appointments"],
    queryFn: () => fetchMyAppointments({ limit: 200, page: 1 }),
  });

  const handlePatientSearch = (
    value: string | undefined,
    category?: string | undefined
  ) => {
    if (value?.trim()) {
      useAppStore.setState({ search: value, category });
      router.push({
        pathname: ApplicationRoutes.SEARCH.INDEX as RelativePathString,
        params: { search: value, category },
      });
    }
  };

  const appointments = useMemo(
    () => appointmentsQuery.data?.data ?? [],
    [appointmentsQuery.data]
  );
  const isActiveStatus = (s?: string) => {
    const st = s?.toLowerCase();
    return st === "upcoming" || st === "ongoing";
  };
  const activeAppointments = useMemo(
    () => appointments.filter((a: any) => isActiveStatus(a?.status)),
    [appointments]
  );

  const getAppointmentCountForDate = (date: DateType): number => {
    const d = DateTime.fromJSDate(new Date(date as string));
    if (!d.isValid) return 0;
    return activeAppointments.reduce((acc: number, a: any) => {
      const iso = a?.appointmentStartAt || a?.timeAvailability?.startDateTime;
      const ad = iso ? DateTime.fromISO(iso) : null;
      return ad && ad.isValid && ad.hasSame(d, "day") ? acc + 1 : acc;
    }, 0);
  };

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
      setSelectedDate(date);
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

  // Appointments for the currently selected day
  const selectedDayAppointments = useMemo(() => {
    if (!selectedDate) return [] as any[];
    const d = DateTime.fromJSDate(new Date(selectedDate as string));
    if (!d.isValid) return [] as any[];
    return activeAppointments.filter((a: any) => {
      const iso = a?.appointmentStartAt || a?.timeAvailability?.startDateTime;
      const ad = iso ? DateTime.fromISO(iso) : null;
      return ad && ad.isValid && ad.hasSame(d, "day");
    });
  }, [activeAppointments, selectedDate]);

  const renderAppointmentItem = ({ item: appointment }: { item: any }) => {
    const { timeAvailability, status, appointmentStartAt, user, notes } =
      appointment || {};
    const doctorDetails = timeAvailability?.doctorDetails as any;

    return (
      <View style={styles.appointmentItem}>
        <AppointmentCard
          appointmentDate={formatDateTime(appointmentStartAt) as string}
          appointmentStatus={status || "upcoming"}
          hospitalName={doctorDetails?.clinicName}
          doctorName={
            user
              ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() ||
                "Patient"
              : "Patient"
          }
          tagText={notes || undefined}
          id={appointment?.id}
          paymentStatus={appointment.status}
          useFullWidth={true}
        />
      </View>
    );
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView style={styles.container}>
        <Spacer space={30} />

        {/* Patient Search Bar */}
        <SearchInput
          placeholder="Search for patients"
          wrapperStyle={styles.searchWrapper}
          onSubmit={handlePatientSearch}
        />

        <Spacer space={20} />

        <View style={styles.calendarContainer}>
          <CustomDatePicker
            mode="single"
            value={selectedDate}
            onChange={({ date }) => setSelectedDate(date)}
            minDate={new Date()}
            showOutsideDays
            hideHeader={false}
            containerHeight={350}
            components={{ Day: DayWithDots as any }}
            onMonthChange={(m) => setViewMonth(m)}
            onYearChange={(y) => setViewYear(y)}
          />
        </View>

        <Spacer space={30} />

        {appointmentsQuery.isLoading ? (
          <FullScreenLoader
            loadingText=""
            size="small"
            heading=""
            hideLoadingText
          />
        ) : selectedDayAppointments.length > 0 ? (
          <FlatList
            data={selectedDayAppointments}
            renderItem={renderAppointmentItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <EmptyFallback
            title="No Upcoming/Ongoing Appointments"
            message="You have no upcoming or ongoing appointments for this day."
          />
        )}
      </ScrollView>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  searchWrapper: {
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 8,
  },
  calendarContainer: {
    marginHorizontal: 0,
    backgroundColor: Colors.OTHERS.WHITE,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 12,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  appointmentItem: {
    marginBottom: 10,
  },
  loadingContainer: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyContainer: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  // Day cell styles (mirrors Home Calendar)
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
    color: Colors.light.white,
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

export default CalendarScreen;
