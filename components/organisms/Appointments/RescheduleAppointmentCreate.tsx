import React, { useMemo, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import TitleText from "@/components/atoms/Doctor/TitleText";
import SelectInput from "@/components/global/Inputs/SelectInput";
import MultilineTextInput from "@/components/global/Inputs/MultilineTextInput";
import Button from "@/components/global/Button";
import { Colors } from "@/constants/Colors";
import useToast from "@/hooks/useToast";
import { IAppointmentApi } from "@/interfaces/doctors";
import { IAppointmentSlotEntry } from "@/interfaces/appointments";
import { fetchAvailabilities } from "@/services/doctors.service";
import { rescheduleAppointment } from "@/services/appointment.service";
import { DateTime } from "luxon";

type Props = {
  appointment: IAppointmentApi | null;
  onRescheduleComplete?: () => void;
};

export default function RescheduleAppointmentCreate({ appointment, onRescheduleComplete }: Props) {
  const { showErrorToast, showSuccessToast } = useToast();
  const queryClient = useQueryClient();
  const doctorProfileId = appointment?.doctor?.id;

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<IAppointmentSlotEntry | null>(null);
  const [notes, setNotes] = useState<string>(appointment?.notes || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: availability, isPending, error } = useQuery({
    queryKey: ["availableTimes", doctorProfileId],
    queryFn: () => fetchAvailabilities(doctorProfileId as string),
    enabled: Boolean(doctorProfileId),
  });

  const appointmentSlots = availability?.data?.appointmentSlot || {};

  const dateOptions = useMemo(() => {
    const dates = Object.keys(appointmentSlots || {});
    return dates.map((d) => ({
      label: (() => {
        try {
          return DateTime.fromISO(d).toFormat("ccc, LLL d");
        } catch {
          return d;
        }
      })(),
      value: d,
    }));
  }, [appointmentSlots]);

  const timeOptions = useMemo(() => {
    if (!selectedDate) return [];
    const slots: IAppointmentSlotEntry[] = appointmentSlots[selectedDate] || [];
    return slots.map((s) => ({
      label: s.time,
      value: s.id,
    }));
  }, [appointmentSlots, selectedDate]);

  const onSelectDate = (value: string | number) => {
    const v = String(value);
    setSelectedDate(v);
    setSelectedSlot(null);
  };

  const onSelectTime = (value: string | number) => {
    const slots: IAppointmentSlotEntry[] = selectedDate
      ? appointmentSlots[selectedDate] || []
      : [];
    const found = slots.find((s) => s.id === value);
    setSelectedSlot(found || null);
  };

  const isSameAsCurrent = useMemo(() => {
    if (!appointment?.appointmentDate || !appointment?.appointmentStartAt) return false;
    if (!selectedSlot || !selectedDate) return false;
    const isSameDate = DateTime.fromISO(appointment.appointmentDate).toFormat("yyyy-MM-dd") === selectedDate;
    const isSameTime = DateTime.fromISO(appointment.appointmentStartAt).toMillis() === DateTime.fromISO(selectedSlot.time24).toMillis();
    return isSameDate && isSameTime;
  }, [appointment, selectedDate, selectedSlot]);

  const handleSubmit = async () => {
    if (!appointment?.id) {
      showErrorToast("Error", "Missing appointment ID");
      return;
    }
    if (!selectedDate) {
      showErrorToast("Validation Error", "Please select a date");
      return;
    }
    if (!selectedSlot) {
      showErrorToast("Validation Error", "Please select a time");
      return;
    }
    if (isSameAsCurrent) {
      showErrorToast("Cannot Reschedule", "Please choose a different date/time than the current appointment.");
      return;
    }

    setIsSubmitting(true);
    try {
      await rescheduleAppointment(appointment.id, {
        notes: notes?.trim() || "",
        startDateTime: selectedSlot.time24,
        appointmentId: appointment.id,
        newTimeAvailabilityId: selectedSlot.id,
      });

      await queryClient.invalidateQueries({ queryKey: ["fetchAppointmentById:" + appointment.id] });
      showSuccessToast("Success", "Appointment rescheduled successfully.");
      onRescheduleComplete?.();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || "Failed to reschedule appointment.";
      showErrorToast("Error", msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <TitleText title="Select Appointment Date" />
      <SelectInput
        label="Date"
        options={dateOptions}
        placeholder={isPending ? "Loading dates..." : dateOptions.length ? "Select a date" : "No dates available"}
        value={selectedDate || undefined}
        onSelect={onSelectDate}
        containerViewStyle={styles.inputBlock}
        disabled={isPending || !dateOptions.length}
      />

      <View style={styles.sectionSpacer} />
      <TitleText title="Available Time" />
      <SelectInput
        label="Time"
        options={timeOptions}
        placeholder={selectedDate ? (timeOptions.length ? "Select a time" : "No times for this date") : "Select a date first"}
        value={selectedSlot?.id || undefined}
        onSelect={onSelectTime}
        containerViewStyle={styles.inputBlock}
        disabled={!selectedDate || isPending}
      />
      {error && <Text style={styles.errorText}>Failed to load times.</Text>}

      <View style={styles.sectionSpacer} />
      <TitleText title="Notes for Patients" />
      <Text style={styles.helperText}>Share any details the patient should know.</Text>
      <MultilineTextInput
        numberOfLines={4}
        value={notes}
        onChangeText={setNotes}
        inputStyles={{ minHeight: 120, marginTop: 12, marginBottom: 12 }}
      />
      <View style={{ height: 8 }} />
      <Button
        text={isSubmitting ? "Rescheduling..." : "Confirm Reschedule"}
        onPress={handleSubmit}
        disabled={!selectedDate || !selectedSlot || isSubmitting}
        loading={isSubmitting}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  inputBlock: {
    marginTop: 10,
    marginBottom: 18,
  },
  sectionSpacer: {
    height: 12,
  },
  helperText: {
    color: Colors.OTHERS.SUGAR_PINE,
    fontSize: 12,
    marginBottom: 10,
  },
  errorText: {
    color: Colors.RED.SEVEN,
    marginBottom: 10,
  },
});
