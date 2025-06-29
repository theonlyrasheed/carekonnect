import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchAvailabilities } from "@/services/doctors.service";
import { rescheduleAppointment } from "@/services/appointment.service";
import { IAppointmentApi } from "@/interfaces/doctors";
import { formatISODate } from "@/utils/general";
import { DateTime } from "luxon";
import { IAppointmentSlotEntry } from "@/interfaces/appointments";
import { CustomDate } from "@/molecules/Input/DateInput";
import ScreenSection from "@/components/global/ScreenSection";
import { Colors } from "@/constants/Colors";
import TextStyles from "@/constants/TextStyles";
import AvailabilityTimeCard from "@/components/molecules/Doctors/AvailabilityTimeCard";
import Button from "@/components/global/Button";
import MultilineTextInput from "@/components/global/Inputs/MultilineTextInput";
import FullScreenLoader from "@/components/global/Loader/FullScreenLoader";
import useToast from "@/hooks/useToast";
import TitleText from "@/components/atoms/Doctor/TitleText";

interface Props {
  appointment: IAppointmentApi | null;
  onRescheduleComplete?: () => void;
}

export default function RescheduleAppointment({
  appointment,
  onRescheduleComplete,
}: Props) {
  const doctorProfile = appointment?.doctor;
  const { showErrorToast, showSuccessToast } = useToast();
  const queryClient = useQueryClient();
  const [availableTimeIndex, setAvailableTimeIndex] = useState<number | null>(
    null
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [timeAvailability, setTimeAvailability] =
    useState<IAppointmentSlotEntry | null>(null);
  const [appointmentDuration, setAppointmentDuration] = useState<string | null>(
    null
  );
  const [reason, setReason] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (appointment) {
      if (appointment.appointmentDate) {
        try {
          const formattedDate = formatISODate(
            appointment.appointmentDate,
            "yyyy-MM-dd"
          );
          setSelectedDate(formattedDate);
        } catch (error) {
          console.error("Error formatting appointment date:", error);
          setSelectedDate(appointment.appointmentDate);
        }
      }

      if (appointment.notes) {
        setReason(appointment.notes);
      }
    }
  }, [appointment]);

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

  const appointmentSlots = useMemo(
    () => appointmentAvailableTimes?.data?.appointmentSlot || {},
    [appointmentAvailableTimes]
  );

  const availableTimes = useMemo(() => {
    if (!selectedDate) {
      return [];
    }

    try {
      const formattedDate = formatISODate(selectedDate, "yyyy-MM-dd");
      const slots = appointmentSlots[formattedDate] || [];

      // Find the time slot that matches the current appointment time
      if (appointment?.appointmentStartAt && slots.length > 0) {
        try {
          const appointmentTime = DateTime.fromISO(
            appointment.appointmentStartAt
          );
          if (appointmentTime.isValid) {
            const appointmentTimeMillis = appointmentTime.toMillis();

            const currentTimeSlot = slots.find((slot) => {
              try {
                const slotTime = DateTime.fromISO(slot.time24);
                return (
                  slotTime.isValid &&
                  slotTime.toMillis() === appointmentTimeMillis
                );
              } catch (e) {
                console.error("Error processing time slot:", e);
                return false;
              }
            });

            if (currentTimeSlot) {
              // console.log("Current time slot:", currentTimeSlot);
              setTimeAvailability(currentTimeSlot);
              const timeIndex = slots.findIndex(
                (slot) => slot.id === currentTimeSlot.id
              );
              setAvailableTimeIndex(timeIndex);
            }
          }
        } catch (e) {
          console.error("Error processing appointment time:", e);
        }
      }

      return slots;
    } catch (e) {
      console.error("Error in availableTimes calculation:", e);
      return [];
    }
  }, [selectedDate, appointmentSlots, appointment?.appointmentStartAt]);

  const handleAvailableTime = useCallback(
    (avail: IAppointmentSlotEntry, index: number) => {
      // Check if this is the same time slot as the current appointment
      const isCurrentAppointmentTime =
        appointment?.appointmentStartAt &&
        DateTime.fromISO(avail.time24).toMillis() ===
          DateTime.fromISO(appointment.appointmentStartAt).toMillis();

      if (
        isCurrentAppointmentTime &&
        selectedDate &&
        appointment?.appointmentDate &&
        formatISODate(selectedDate, "yyyy-MM-dd") ===
          formatISODate(appointment.appointmentDate, "yyyy-MM-dd")
      ) {
        showErrorToast(
          "Current Appointment Time",
          "This is your current appointment time. Select a different time to reschedule."
        );
      }

      setTimeout(() => {
        setTimeAvailability(avail);
        setAvailableTimeIndex(index);
      }, 150);
    },
    [appointment, selectedDate]
  );

  useEffect(() => {
    const originalDate = appointment?.appointmentDate
      ? formatISODate(appointment.appointmentDate, "yyyy-MM-dd")
      : null;

    if (selectedDate !== originalDate) {
      setAvailableTimeIndex(null);
      setTimeAvailability(null);
      setAppointmentDuration(null);
    }
  }, [selectedDate, appointment?.appointmentDate]);

  useEffect(() => {
    if (availableTimes.length > 0) {
      setAppointmentDuration(availableTimes[0]?.duration + " minutes");
    } else {
      setAppointmentDuration(null);
    }
  }, [availableTimes]);

  const onDateChange = (date: string) => {
    if (date) {
      setSelectedDate(date);
    }
  };

  const enabledDates = useMemo(() => {
    return Object.keys(appointmentSlots);
  }, [appointmentSlots]);

  const isCurrentTimeSelected = useMemo(() => {
    if (!appointment?.appointmentStartAt || !timeAvailability) {
      return false;
    }

    const isSameDate =
      selectedDate &&
      appointment.appointmentDate &&
      formatISODate(selectedDate, "yyyy-MM-dd") ===
        formatISODate(appointment.appointmentDate, "yyyy-MM-dd");

    const isSameTime =
      DateTime.fromISO(timeAvailability.time24).toMillis() ===
      DateTime.fromISO(appointment.appointmentStartAt).toMillis();

    return isSameDate && isSameTime;
  }, [appointment, selectedDate, timeAvailability]);

  const handleReschedule = async () => {
    if (isCurrentTimeSelected) {
      showErrorToast(
        "Cannot Reschedule",
        "You've selected the same date and time as your current appointment. Please select a different time to reschedule."
      );
      return;
    }

    if (!selectedDate) {
      showErrorToast("Validation Error", "Please select a date");
      return;
    }

    if (availableTimeIndex === null || !timeAvailability) {
      showErrorToast("Validation Error", "Please select a time slot");
      return;
    }

    if (!appointment?.id) {
      showErrorToast("Error", "Cannot reschedule: Missing appointment ID");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        appointmentId: appointment.id,
        newTimeAvailabilityId: timeAvailability.id,
        startDateTime: timeAvailability.time24,
        notes: reason,
      };

      await rescheduleAppointment(appointment.id, payload);

      await queryClient.invalidateQueries({
        queryKey: ["fetchAppointmentById:" + appointment.id],
      });

      showSuccessToast(
        "Success",
        "Your appointment has been rescheduled successfully!"
      );

      if (onRescheduleComplete) {
        onRescheduleComplete();
      }
    } catch (error: any) {
      console.error("Error rescheduling appointment:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to reschedule appointment. Please try again.";

      showErrorToast("Error", errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ScreenSection sectionTitle="">
        <TitleText title="Select Appointment Date" />

        {/* <Text style={styles.subtitle}>
          Please select a new date and time for your appointment
        </Text> */}

        {/* Select Date Section */}
        <View style={styles.section}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.helpTip}>
              {selectedDate
                ? (() => {
                    try {
                      const dt = DateTime.fromISO(selectedDate);
                      return `Current: ${dt.toFormat("MMM d")}`;
                    } catch (e) {
                      console.error("Date formatting error:", e);
                      return `Current: ${selectedDate}`;
                    }
                  })()
                : "Choose a new date"}
            </Text>
          </View>
          {enabledDates?.length > 0 && (
            <View style={styles.dateContainer}>
              {isPending ? (
                <FullScreenLoader hideLoadingText heading="" size="large" />
              ) : (
                <CustomDate
                  date={selectedDate || new Date()}
                  onDateChange={onDateChange}
                  type={"date"}
                  minDate={new Date()}
                  enabledDates={enabledDates}
                  mode={"single"}
                />
              )}
            </View>
          )}
        </View>

        {selectedDate && (
          <View style={styles.section}>
            {/* <Text style={styles.sectionTitle}>Selected Date</Text>
            <View style={styles.selectedDateContainer}>
              <Text style={styles.selectedDateText}>
                {(() => {
                  try {
                    return DateTime.fromISO(selectedDate).toFormat(
                      "EEEE, MMMM d, yyyy"
                    );
                  } catch (e) {
                    console.error("Date formatting error:", e);
                    return selectedDate;
                  }
                })()}
              </Text>
            </View> */}

            <TitleText title="Appointment Duration" />

            {/* <Text style={styles.sectionTitle}>Appointment Duration</Text> */}
            <Text style={styles.durationText}>
              {appointmentDuration ||
                "Durations for the selected date will appear here"}
            </Text>
          </View>
        )}

        {selectedDate && (
          <View style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <TitleText title="Available Time" />

              <Text style={styles.helpTip}>Tap a time to select it</Text>
            </View>

            <View style={styles.availableTimes}>
              {isPending ? (
                <ActivityIndicator size="small" color={Colors.OTHERS.primary} />
              ) : availableTimes.length > 0 ? (
                availableTimes.map((time, index) => (
                  <AvailabilityTimeCard
                    key={index}
                    text={time.time}
                    wrapperStyle={{ marginRight: 10, marginBottom: 10 }}
                    isActive={availableTimeIndex === index}
                    onPress={() => handleAvailableTime(time, index)}
                  />
                ))
              ) : (
                <View style={styles.noTimesContainer}>
                  <Text style={styles.noTimesText}>
                    No available times for {selectedDate}
                  </Text>
                  <Text style={styles.helpText}>
                    Please try selecting a different date or contact the
                    doctor's office.
                  </Text>
                  {error && (
                    <Text style={styles.errorText}>
                      Error loading times: {error.message}
                    </Text>
                  )}
                  <Button
                    text="Refresh"
                    onPress={() => refetch()}
                    extraStyles={styles.refreshButton}
                  />
                </View>
              )}
            </View>
          </View>
        )}

        <View style={styles.section}>
          <TitleText title="Description" />
          <MultilineTextInput
            value={reason}
            onChangeText={setReason}
            placeholder="Describe your reason for the appointment"
          />
        </View>

        <View
          style={{
            alignItems: "center",
          }}
        >
          <Button
            text={isSubmitting ? "Rescheduling..." : "Confirm Reschedule"}
            onPress={handleReschedule}
            disabled={
              !selectedDate || availableTimeIndex === null || isSubmitting
            }
            extraStyles={styles.button}
          />

          <Button
            text="Close"
            variant="secondary"
            onPress={() => onRescheduleComplete?.()}
            extraStyles={{
              maxWidth: "80%",
            }}
          />
        </View>
      </ScreenSection>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 16,
  },
  subtitle: {
    ...TextStyles.BODY.MD,
    marginBottom: 24,
    color: Colors.OTHERS.NIGHTMARE,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontWeight: "600",
    marginBottom: 12,
    color: Colors.GREEN.ELEVEN,
    fontSize: 18,
    // fontWeight: "600",
    // color: Colors.GREEN.ELEVEN,
    // marginBottom: 12,
  },
  dateContainer: {
    minHeight: 300,
  },
  availableTimes: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
  },
  durationText: {
    fontSize: 14,
    fontWeight: "400",
    color: Colors.BROWN.EIGHT,
  },
  noTimesContainer: {
    alignItems: "center",
    padding: 16,
    width: "100%",
  },
  noTimesText: {
    color: Colors.BROWN.EIGHT,
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
  },
  helpText: {
    color: Colors.OTHERS.SUGAR_PINE,
    fontSize: 12,
    fontWeight: "400",
    marginBottom: 16,
    textAlign: "center",
  },
  errorText: {
    color: Colors.OTHERS.error,
    fontSize: 12,
    marginBottom: 16,
  },
  refreshButton: {
    paddingHorizontal: 20,
    paddingVertical: 6,
    height: 36,
    marginTop: 8,
  },
  infoContainer: {
    backgroundColor: Colors.OTHERS.DELICATE_SAPLING,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14,
    color: Colors.OTHERS.CHESTNUT_GREEN,
    lineHeight: 20,
  },
  selectedDateContainer: {
    backgroundColor: Colors.OTHERS.COLD_BLOODED,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  selectedDateText: {
    fontSize: 16,
    fontWeight: "500",
    color: Colors.OTHERS.HORNBLENDE_GREEN,
    textAlign: "center",
  },
  sectionTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  helpTip: {
    fontSize: 12,
    fontStyle: "italic",
    color: Colors.BROWN.FIVE,
  },
  button: {
    marginTop: 24,
    marginBottom: 36,
    maxWidth: "80%",
  },
  currentTimeLabel: {
    backgroundColor: Colors.GREEN.ONE,
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.GREEN.FIVE,
  },
  currentTimeLabelText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.GREEN.EIGHT,
    textAlign: "center",
  },
});
