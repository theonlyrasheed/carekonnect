import React, { useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import CustomSafeArea from "@/components/CustomSafeArea";
import Spacer from "@/components/global/Spacer";
import useToast from "@/hooks/useToast";
import { useUser } from "@/hooks/useUser";
import { useMutation } from "@tanstack/react-query";
import { createAvailabilities } from "@/services/availabilities.service";
import Button from "@/components/global/Button";
import { extractServerErrorMessage } from "@/utils/general";
import { APP_ROUTES } from "@/config/routes";
import { router } from "expo-router";
import TitleText from "@/components/atoms/Doctor/TitleText";
import Input from "@/components/global/Inputs/TextInput";
import SelectInput from "@/components/global/Inputs/SelectInput";
import MultilineTextInput from "@/components/global/Inputs/MultilineTextInput";
import { Colors } from "@/constants/Colors";
import { Controller, useForm } from "react-hook-form";

type TimeSlot = { startTime: string; endTime: string };
type DaySchedule = { day: string; timeSlots: TimeSlot[] };

const DAYS: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_FULL: Record<string, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

const DURATIONS = [15, 20, 25, 30, 45, 60];
const GAPS = [0, 5, 10, 15, 20, 30];

const defaultSlotsForDay = (day: string): TimeSlot[] => {
  // Basic defaults to help users get started quickly
  if (day === "Sat") return [{ startTime: "13:00", endTime: "22:00" }];
  if (day === "Sun") return [{ startTime: "09:00", endTime: "17:00" }];
  return [{ startTime: "09:00", endTime: "21:00" }];
};

type FormValues = {
  title: string;
  duration: number;
  timeGap: number;
  fee: string; // formatted string, parsed on submit
  followUpFee: string; // formatted string, parsed on submit
  specializedFee: string; // formatted string, parsed on submit
  notes: string;
  schedule: DaySchedule[];
};

const CreateAppointScreen = () => {
  const { showErrorToast, showSuccessToast } = useToast();
  const { user } = useUser();

  // Currency helpers
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(
      Math.max(0, Math.floor(value || 0))
    );
  const parseCurrency = (text: string) => {
    const digits = (text || "").replace(/[^0-9]/g, "");
    if (!digits) return NaN;
    return Number(digits);
  };

  const form = useForm<FormValues>({
    mode: "onChange",
    defaultValues: {
      title: "General Consultation",
      duration: 30,
      timeGap: 15,
      fee: formatCurrency(15000),
      followUpFee: formatCurrency(10000),
      specializedFee: formatCurrency(20000),
      notes:
        "Please, make sure your medical history has been filled and completed.",
      schedule: DAYS.map((d) => ({ day: d, timeSlots: defaultSlotsForDay(d) })),
    },
  });
  const { control, handleSubmit, setValue, watch } = form;

  const mutation = useMutation({
    mutationFn: createAvailabilities,
    onSuccess: (data) => {
      showSuccessToast("Success", "Appointment created successfully.");
      router.push(APP_ROUTES.SUCCESS_SCREEN.TIME_AVAILABILITY.CREATED);
    },
    onError: (error) => {
      console.log("failed time available", error);
      showErrorToast(
        "Error",
        extractServerErrorMessage(error) || "Failed to create appointment."
      );
      //   console.error("Error creating appointment:", error);
    },
  });

  const timeOptions = useMemo(() => {
    const items: { label: string; value: string }[] = [];
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m += 15) {
        const hh = String(h).padStart(2, "0");
        const mm = String(m).padStart(2, "0");
        const label = `${hh}:${mm}`;
        items.push({ label, value: label });
      }
    }
    return items;
  }, []);

  const schedule = watch("schedule");

  const handleAddSlot = (index: number) => {
    const next = [...schedule];
    const day = next[index];
    day.timeSlots = [
      ...day.timeSlots,
      { startTime: "09:00", endTime: "17:00" },
    ];
    next[index] = { ...day };
    setValue("schedule", next, { shouldDirty: true });
  };

  const handleRemoveSlot = (dayIndex: number, slotIndex: number) => {
    const next = [...schedule];
    const day = next[dayIndex];
    day.timeSlots = day.timeSlots.filter((_, i) => i !== slotIndex);
    next[dayIndex] = { ...day };
    setValue("schedule", next, { shouldDirty: true });
  };

  const handleSlotChange = (
    dayIndex: number,
    slotIndex: number,
    key: "startTime" | "endTime",
    value: string
  ) => {
    const next = [...schedule];
    const day = next[dayIndex];
    const slots = [...day.timeSlots];
    slots[slotIndex] = { ...slots[slotIndex], [key]: value } as TimeSlot;
    day.timeSlots = slots;
    next[dayIndex] = { ...day };
    setValue("schedule", next, { shouldDirty: true });
  };

  const onSubmit = (values: FormValues) => {
    const {
      title,
      duration,
      timeGap,
      fee,
      followUpFee,
      specializedFee,
      notes,
      schedule,
    } = values;
    if (!user?.id) {
      showErrorToast("Error", "User ID is not available.");
      return;
    }

    const feeNum = parseCurrency(fee);
    const fupNum = parseCurrency(followUpFee);
    const specNum = parseCurrency(specializedFee);
    if (Number.isNaN(feeNum) || Number.isNaN(fupNum) || Number.isNaN(specNum)) {
      showErrorToast("Validation Error", "Please enter valid numeric fees.");
      return;
    }
    if (!duration || duration <= 0) {
      showErrorToast(
        "Validation Error",
        "Please select an appointment duration."
      );
      return;
    }
    const hasAnySlot = schedule.some((d) => (d?.timeSlots?.length || 0) > 0);
    if (!hasAnySlot) {
      showErrorToast(
        "Validation Error",
        "Please add at least one time slot in your weekly schedule."
      );
      return;
    }

    const payload = {
      title: title.trim(),
      notes: notes?.trim() || undefined,
      duration: String(duration),
      timeGap: Number(timeGap),
      fee: feeNum,
      followUpFee: fupNum,
      specializedFee: specNum,
      repeatFrequency: "weekly" as const,
      isRecurring: true,
      isAvailable: true,
      createdByAdmin: false,
      schedule: schedule.map((d) => ({
        day: DAY_FULL[d.day] || d.day,
        isAvailable: (d?.timeSlots?.length || 0) > 0,
        timeSlots: (d.timeSlots || []).map((s) => ({
          startTime: s.startTime,
          endTime: s.endTime,
        })),
      })),
      doctorDetailId: user?.doctorDetails?.id || undefined,
    } as any;
    mutation.mutate(payload);
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView style={styles.container}>
        <Spacer space={24} />

        {/* Title */}
        <TitleText title="Title" />
        <Controller
          control={control}
          name="title"
          rules={{ required: true }}
          render={({ field }) => (
            <Input
              name="title"
              placeholder="e.g. General Consultation"
              value={field.value}
              onChangeText={field.onChange}
              inputStyles={styles.input}
              containerViewStyle={styles.inputBlock}
              hideIcon
            />
          )}
        />

        <Spacer space={16} />

        {/* Duration & Gap */}
        <View style={styles.sectionHeader}>
          <Ionicons
            name="time-outline"
            size={18}
            color={Colors.OTHERS.SUGAR_PINE}
          />
          <Text style={styles.sectionHeaderText}>
            Appointment duration and time gaps.
          </Text>
        </View>
        <Text style={styles.helperText}>
          How long should each appointment last? And what is time gap between
          each session?
        </Text>
        <View style={styles.row}>
          <View style={styles.rowItem}>
            <Controller
              control={control}
              name="duration"
              render={({ field }) => (
                <SelectInput
                  label="Duration"
                  placeholder="Select duration"
                  options={DURATIONS.map((m) => ({
                    label: `${m} minutes`,
                    value: m,
                  }))}
                  value={field.value}
                  onSelect={(val) => field.onChange(Number(val))}
                  containerViewStyle={styles.selectBlock}
                />
              )}
            />
          </View>
          <View style={styles.spacer} />
          <View style={styles.rowItem}>
            <Controller
              control={control}
              name="timeGap"
              render={({ field }) => (
                <SelectInput
                  label="Time Gap"
                  placeholder="Select gap"
                  options={GAPS.map((m) => ({
                    label: `${m} minutes`,
                    value: m,
                  }))}
                  value={field.value}
                  onSelect={(val) => field.onChange(Number(val))}
                  containerViewStyle={styles.selectBlock}
                />
              )}
            />
          </View>
        </View>

        <Spacer space={20} />

        {/* Fees */}
        <View style={styles.sectionHeader}>
          <Ionicons
            name="cash-outline"
            size={18}
            color={Colors.OTHERS.SUGAR_PINE}
          />
          <Text style={styles.sectionHeaderText}>
            Appointment Fee Preferences
          </Text>
        </View>
        <Controller
          control={control}
          name="fee"
          render={({ field }) => (
            <Input
              name="fee"
              keyboardType="number-pad"
              value={field.value}
              onChangeText={(txt) => {
                const digits = (txt || "").replace(/[^0-9]/g, "");
                field.onChange(digits ? formatCurrency(Number(digits)) : "");
              }}
              inputStyles={styles.input}
              containerViewStyle={styles.inputBlock}
              hideIcon
            />
          )}
        />

        <Spacer space={12} />
        <View style={styles.sectionHeader}>
          <Ionicons
            name="refresh-outline"
            size={18}
            color={Colors.OTHERS.SUGAR_PINE}
          />
          <Text style={styles.sectionHeaderText}>Follow Appointment Fee</Text>
        </View>
        <Controller
          control={control}
          name="followUpFee"
          render={({ field }) => (
            <Input
              name="followUpFee"
              keyboardType="number-pad"
              value={field.value}
              onChangeText={(txt) => {
                const digits = (txt || "").replace(/[^0-9]/g, "");
                field.onChange(digits ? formatCurrency(Number(digits)) : "");
              }}
              inputStyles={styles.input}
              containerViewStyle={styles.inputBlock}
              hideIcon
            />
          )}
        />

        <Spacer space={12} />
        <View style={styles.sectionHeader}>
          <Ionicons
            name="medkit-outline"
            size={18}
            color={Colors.OTHERS.SUGAR_PINE}
          />
          <Text style={styles.sectionHeaderText}>
            Specialized Appointment Fee
          </Text>
        </View>
        <Controller
          control={control}
          name="specializedFee"
          render={({ field }) => (
            <Input
              name="specializedFee"
              keyboardType="number-pad"
              value={field.value}
              onChangeText={(txt) => {
                const digits = (txt || "").replace(/[^0-9]/g, "");
                field.onChange(digits ? formatCurrency(Number(digits)) : "");
              }}
              inputStyles={styles.input}
              containerViewStyle={styles.inputBlock}
              hideIcon
            />
          )}
        />

        <Spacer space={20} />

        {/* General availability */}
        <TitleText title="General availability" />
        <Text style={styles.helperText}>
          Set when you're regularly available for appointments.
        </Text>

        {schedule.map((d, dayIndex) => (
          <View key={d.day} style={styles.dayBlock}>
            <Text style={styles.dayTitle}>{d.day}</Text>
            {d.timeSlots.map((slot, slotIndex) => (
              <View key={`${d.day}-${slotIndex}`} style={styles.slotRow}>
                <View style={styles.rowItem}>
                  <SelectInput
                    label="Start"
                    placeholder="Start"
                    options={timeOptions}
                    value={slot.startTime}
                    onSelect={(val) =>
                      handleSlotChange(
                        dayIndex,
                        slotIndex,
                        "startTime",
                        String(val)
                      )
                    }
                    containerViewStyle={styles.selectCompact}
                  />
                </View>
                <Text style={styles.toText}>–</Text>
                <View style={styles.rowItem}>
                  <SelectInput
                    label="End"
                    placeholder="End"
                    options={timeOptions}
                    value={slot.endTime}
                    onSelect={(val) =>
                      handleSlotChange(
                        dayIndex,
                        slotIndex,
                        "endTime",
                        String(val)
                      )
                    }
                    containerViewStyle={styles.selectCompact}
                  />
                </View>
                <TouchableOpacity
                  accessibilityLabel={`Remove slot ${slotIndex + 1} for ${d.day}`}
                  onPress={() => handleRemoveSlot(dayIndex, slotIndex)}
                  style={styles.iconBtn}
                >
                  <Ionicons
                    name="trash-outline"
                    size={18}
                    color={Colors.RED.SEVEN}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  accessibilityLabel={`Add slot for ${d.day}`}
                  onPress={() => handleAddSlot(dayIndex)}
                  style={styles.iconBtn}
                >
                  <Ionicons
                    name="add-circle-outline"
                    size={20}
                    color={Colors.GREEN.ELEVEN}
                  />
                </TouchableOpacity>
              </View>
            ))}
            {d.timeSlots.length === 0 && (
              <TouchableOpacity
                onPress={() => handleAddSlot(dayIndex)}
                style={styles.addSlotCta}
              >
                <Ionicons
                  name="add-outline"
                  size={16}
                  color={Colors.GREEN.ELEVEN}
                />
                <Text style={styles.addSlotText}>Add time slot</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}

        <Spacer space={16} />
        <TitleText title="Notes for Patients" />
        <Text style={styles.helperText}>
          What patients need to know before an appointment.
        </Text>
        <Controller
          control={control}
          name="notes"
          render={({ field }) => (
            <MultilineTextInput
              numberOfLines={4}
              value={field.value}
              onChangeText={field.onChange}
              inputStyles={{ minHeight: 120, marginTop: 8, marginBottom: 8 }}
            />
          )}
        />

        <Button
          text="Update & Initialize Schedule"
          onPress={handleSubmit(onSubmit)}
          disabled={mutation.isPending}
          loading={mutation.isPending}
          extraStyles={{ marginTop: 20 }}
        />
        <Spacer space={60} />
      </ScrollView>
    </CustomSafeArea>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    marginTop: 6,
  },
  inputBlock: {
    marginTop: 8,
    marginBottom: 18,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    marginBottom: 6,
  },
  sectionHeaderText: {
    fontSize: 14,
    color: Colors.OTHERS.SUGAR_PINE,
    fontWeight: "500",
  },
  helperText: {
    color: Colors.OTHERS.SUGAR_PINE,
    fontSize: 12,
    marginTop: 4,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 16,
  },
  rowItem: {
    flex: 1,
  },
  spacer: {
    width: 12,
  },
  dayBlock: {
    marginTop: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.BROWN.BASE,
  },
  dayTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
    color: Colors.OTHERS.KYOTO_HOUSE,
  },
  slotRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  selectBlock: {
    marginBottom: 0,
  },
  selectCompact: {
    marginBottom: 0,
  },
  toText: {
    marginHorizontal: 6,
    color: Colors.OTHERS.SUGAR_PINE,
  },
  iconBtn: {
    padding: 6,
  },
  addSlotCta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 6,
    marginBottom: 8,
  },
  addSlotText: {
    color: Colors.GREEN.ELEVEN,
    fontWeight: "500",
  },
});

export default CreateAppointScreen;
