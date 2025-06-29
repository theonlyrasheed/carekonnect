import { View, Text, StyleSheet } from "react-native";
import React, { useState, useCallback, useMemo, useEffect } from "react";
import { Colors } from "@/constants/Colors";
import SelectDate from "@/components/molecules/Doctors/SelectDate";
import MultilineTextInput from "@/components/global/Inputs/MultilineTextInput";
import TitleText from "@/components/atoms/Doctor/TitleText";
import AvailabilityTimeCard from "@/components/molecules/Doctors/AvailabilityTimeCard";
import { IDoctorUser, ITimeAvailability } from "@/interfaces/doctors";
import { useQuery } from "@tanstack/react-query";
import { fetchAvailabilities } from "@/services/doctors.service";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import { formatISODate, getDateAsLuxon } from "@/utils/general";
import { IAppointmentSlotEntry } from "@/interfaces/appointments";
import { useFocusEffect } from "expo-router";
import { CustomDate } from "@/molecules/Input/DateInput";
import { DateTime } from "luxon";

interface Props {
  doctor: IDoctorUser;
  inputValue: string;
  onInputChange: (text: string) => void;
  selectedDate: string | null;
  setSelectedDate: React.Dispatch<React.SetStateAction<string | null>>;
  setTimeAvailability: React.Dispatch<
    React.SetStateAction<IAppointmentSlotEntry | null>
  >;
  errorMessage?: string;
}

const AboutDoctor = React.memo((props: Props) => {
  const {
    doctor,
    inputValue,
    onInputChange,
    selectedDate,
    setSelectedDate,
    setTimeAvailability,
    errorMessage,
  } = props;
  const doctorProfile = doctor?.doctorDetails;
  const [availableTimeIndex, setAvailableTimeIndex] = useState<number | null>(
    null,
  );
  // const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [appointmentDuration, setAppointmentDuration] = useState<string | null>(
    null,
  );

  const {
    data: appointmentAvailableTimes,
    isPending,
    refetch,
    error,
  } = useQuery({
    queryKey: ["availableTimes", doctorProfile?.id],
    queryFn: () => fetchAvailabilities(doctorProfile?.id as string),
    enabled: Boolean(doctorProfile?.id),
  });

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch]),
  );

  const appointmentSlots = useMemo(
    () => appointmentAvailableTimes?.data?.appointmentSlot || {},
    [appointmentAvailableTimes],
  );

  const availableTimes = useMemo(() => {
    if (selectedDate) {
      const date = getDateAsLuxon(selectedDate);
      const formattedDate = formatISODate(date as any, "yyyy-MM-dd");
      return appointmentSlots[formattedDate] || [];
    }
    return [];
  }, [selectedDate, appointmentSlots]);

  const handleAvailableTime = useCallback(
    (avail: IAppointmentSlotEntry, index: number) => {
      setTimeAvailability(avail);
      setAvailableTimeIndex(index);
    },
    [setTimeAvailability, selectedDate],
  );

  useEffect(() => {
    setAvailableTimeIndex(null);
    setTimeAvailability(null);
    setAppointmentDuration(null);
    console.log(selectedDate);
  }, [selectedDate, setTimeAvailability]);

  useEffect(() => {
    if (availableTimes.length > 0) {
      setAppointmentDuration(availableTimes[0]?.duration + " minutes");
    } else {
      setAppointmentDuration(null);
    }
    console.log(selectedDate, "availableTimes", availableTimes);
  }, [availableTimes]);

  // console.log(JSON.stringify(appointmentSlots || {}));
  // console.log(JSON.stringify(Object.keys(appointmentSlots) || {}));

  const onDateChange = (date: string) => {
    setSelectedDate(date);
  };
  const enabledDates = React.useMemo(() => {
    return Object.keys(appointmentSlots);
  }, [selectedDate, appointmentSlots]);
  // console.log(Object.values(appointmentSlots));

  return (
    <View style={styles.flexContainer}>
      <Text style={styles.description}>{doctorProfile?.bio}</Text>

      {enabledDates?.length > 0 && (
        <>
          <View style={styles.section}>
            <TitleText title="Select Appointment Date" />
            <View style={{ minHeight: 300 }}>
              <CustomDate
                date={selectedDate || new Date()}
                onDateChange={onDateChange}
                type={"date"}
                minDate={new Date()}
                enabledDates={enabledDates}
                mode={"single"}
              />
            </View>
            {/* <SelectDate
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          dates={Object.keys(appointmentSlots) || []}
        /> */}
          </View>

          {selectedDate && (
            <View style={styles.section}>
              <TitleText title="Appointment Duration" />
              <Text style={styles.workingTimeText}>
                {appointmentDuration ||
                  "Durations for the selected date will appear here"}
              </Text>
            </View>
          )}

          {selectedDate && (
            <View style={styles.section}>
              <TitleText title="Available Time" />
              <View style={styles.availableTimes}>
                {availableTimes.length > 0 ? (
                  availableTimes.map((avail, index) => (
                    <AvailabilityTimeCard
                      key={index + avail.time}
                      text={avail.time}
                      wrapperStyle={{ marginRight: 10 }}
                      isActive={availableTimeIndex === index}
                      onPress={() => handleAvailableTime(avail, index)}
                    />
                  ))
                ) : (
                  <Text
                    style={{
                      color: Colors.light.background,
                    }}
                  >
                    Please select a date to see the available appointment times.
                  </Text>
                )}
                {isPending && (
                  <FullScreenLoader size="small" heading="" hideLoadingText />
                )}
                {error && <Text>Failed to fetch available times</Text>}
              </View>
            </View>
          )}

          <View>
            <TitleText title="Description" />
            <MultilineTextInput
              value={inputValue}
              onChangeText={onInputChange}
              placeholder="Describe why you want to see a doctor"
              errorMessage={errorMessage}
            />
          </View>
        </>
      )}
      {enabledDates?.length <= 0 && (
        <Text style={styles.notAvailable}>
          {doctor?.firstName + " " + doctor?.lastName} currently not avialable
          for booking
        </Text>
      )}
    </View>
  );
});

export default AboutDoctor;

const styles = StyleSheet.create({
  flexContainer: {},
  scrollContainer: {},
  section: {
    marginBottom: 24,
  },
  workingTimeText: {
    fontSize: 14,
    color: Colors.BROWN.EIGHT,
  },
  availableTimes: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
  },
  description: {
    fontSize: 14,
    fontWeight: "400",
    color: Colors.BROWN.EIGHT,
    marginBottom: 24,
    marginTop: 16,
  },
  notAvailable: {
    color: Colors.BROWN.EIGHT,
    fontSize: 18,
    fontWeight: "500",
    textAlign: "center",
  },
});
