import React, { useMemo, useState } from "react";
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

type TimeSlot = { start: string; end: string };
type DaySchedule = { day: string; slots: TimeSlot[] };

const DAYS: string[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const DURATIONS = [15, 20, 25, 30, 45, 60];
const GAPS = [0, 5, 10, 15, 20, 30];

const defaultSlotsForDay = (day: string): TimeSlot[] => {
  // Basic defaults to help users get started quickly
  if (day === "Sat") return [{ start: "13:00", end: "22:00" }];
  if (day === "Sun") return [{ start: "09:00", end: "17:00" }];
  return [{ start: "09:00", end: "21:00" }];
};

const CreateAppointScreen = () => {
  const { showErrorToast, showSuccessToast } = useToast();
  const { user } = useUser();

  // Form state
  const [title, setTitle] = useState<string>("General Consultation");
  const [duration, setDuration] = useState<number>(30);
  const [timeGap, setTimeGap] = useState<number>(15);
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
  const handleCurrencyInput = (
    text: string,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const num = parseCurrency(text);
    if (Number.isNaN(num)) setter("");
    else setter(formatCurrency(num));
  };

  const [fee, setFee] = useState<string>(formatCurrency(15000));
  const [followUpFee, setFollowUpFee] = useState<string>(formatCurrency(10000));
  const [specializedFee, setSpecializedFee] = useState<string>(
    formatCurrency(20000)
  );
  const [notes, setNotes] = useState<string>(
    "Please, make sure your medical history has been filled and completed."
  );
  const [schedule, setSchedule] = useState<DaySchedule[]>(
    DAYS.map((d) => ({ day: d, slots: defaultSlotsForDay(d) }))
  );

  const mutation = useMutation({
    mutationFn: createAvailabilities,
    onSuccess: (data) => {
      showSuccessToast("Success", "Appointment created successfully.");
      router.push(APP_ROUTES.APPOINTMENTS.CREATED_SUCCESSFULLY);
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

  const handleAddSlot = (index: number) => {
    setSchedule((prev) => {
      const next = [...prev];
      next[index] = {
        ...next[index],
        slots: [...next[index].slots, { start: "09:00", end: "17:00" }],
      };
      return next;
    });
  };

  const handleRemoveSlot = (dayIndex: number, slotIndex: number) => {
    setSchedule((prev) => {
      const next = [...prev];
      const slots = next[dayIndex].slots.filter((_, i) => i !== slotIndex);
      next[dayIndex] = { ...next[dayIndex], slots: slots.length ? slots : [] };
      return next;
    });
  };

  const handleSlotChange = (
    dayIndex: number,
    slotIndex: number,
    key: "start" | "end",
    value: string
  ) => {
    setSchedule((prev) => {
      const next = [...prev];
      const slots = [...next[dayIndex].slots];
      slots[slotIndex] = { ...slots[slotIndex], [key]: value } as TimeSlot;
      next[dayIndex] = { ...next[dayIndex], slots };
      return next;
    });
  };

  const validate = () => {
    if (!title?.trim()) return "Please enter a title.";
    if (!user?.id) return "User ID is not available.";
    if (!duration || duration <= 0)
      return "Please select an appointment duration.";
    const feeNum = parseCurrency(fee);
    const fupNum = parseCurrency(followUpFee);
    const specNum = parseCurrency(specializedFee);
    if (Number.isNaN(feeNum)) return "Please enter a valid fee.";
    if (Number.isNaN(fupNum)) return "Please enter a valid follow-up fee.";
    if (Number.isNaN(specNum)) return "Please enter a valid specialized fee.";
    // Ensure at least one time slot exists in the week
    const hasAnySlot = schedule.some((d) => d.slots.length > 0);
    if (!hasAnySlot)
      return "Please add at least one time slot in your weekly schedule.";
    return null;
  };

  const getPayload = () => {
    const error = validate();
    if (error) {
      showErrorToast("Validation Error", error);
      return;
    }

    const feeNum = parseCurrency(fee);
    const fupNum = parseCurrency(followUpFee);
    const specNum = parseCurrency(specializedFee);

    const payload = {
      title: title.trim(),
      notes: notes?.trim() || undefined,
      duration: Number(duration),
      timeGap: Number(timeGap),
      fee: feeNum,
      followUpFee: fupNum,
      specializedFee: specNum,
      repeatFrequency: "weekly" as const,
      isRecurring: true,
      isAvailable: true,
      createdByAdmin: false,
      schedule: schedule.map((d) => ({
        day: d.day,
        isAvailable: d.slots.length > 0,
        timeSlots: d.slots.map((s) => ({ startTime: s.start, endTime: s.end })),
      })),
      // keep compatibility for backend that may require userId at top-level
      userId: user?.id,
    } as any;

    mutation.mutate(payload);
  };

  return (
    <CustomSafeArea removeTopSpacing>
      <ScrollView style={styles.container}>
        <Spacer space={24} />

        {/* Title */}
        <TitleText title="Title" />
        <Input
          name="title"
          placeholder="e.g. General Consultation"
          value={title}
          onChangeText={setTitle}
          inputStyles={styles.input}
          containerViewStyle={styles.inputBlock}
          hideIcon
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
            <SelectInput
              label="Duration"
              placeholder="Select duration"
              options={DURATIONS.map((m) => ({
                label: `${m} minutes`,
                value: m,
              }))}
              value={duration}
              onSelect={(val) => setDuration(Number(val))}
              containerViewStyle={styles.selectBlock}
            />
          </View>
          <View style={styles.spacer} />
          <View style={styles.rowItem}>
            <SelectInput
              label="Time Gap"
              placeholder="Select gap"
              options={GAPS.map((m) => ({ label: `${m} minutes`, value: m }))}
              value={timeGap}
              onSelect={(val) => setTimeGap(Number(val))}
              containerViewStyle={styles.selectBlock}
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
        <Input
          name="fee"
          keyboardType="number-pad"
          value={fee}
          onChangeText={(txt) => handleCurrencyInput(txt, setFee)}
          inputStyles={styles.input}
          containerViewStyle={styles.inputBlock}
          hideIcon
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
        <Input
          name="followUpFee"
          keyboardType="number-pad"
          value={followUpFee}
          onChangeText={(txt) => handleCurrencyInput(txt, setFollowUpFee)}
          inputStyles={styles.input}
          containerViewStyle={styles.inputBlock}
          hideIcon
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
        <Input
          name="specializedFee"
          keyboardType="number-pad"
          value={specializedFee}
          onChangeText={(txt) => handleCurrencyInput(txt, setSpecializedFee)}
          inputStyles={styles.input}
          containerViewStyle={styles.inputBlock}
          hideIcon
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
            {d.slots.map((slot, slotIndex) => (
              <View key={`${d.day}-${slotIndex}`} style={styles.slotRow}>
                <View style={styles.rowItem}>
                  <SelectInput
                    label="Start"
                    placeholder="Start"
                    options={timeOptions}
                    value={slot.start}
                    onSelect={(val) =>
                      handleSlotChange(
                        dayIndex,
                        slotIndex,
                        "start",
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
                    value={slot.end}
                    onSelect={(val) =>
                      handleSlotChange(dayIndex, slotIndex, "end", String(val))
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
            {d.slots.length === 0 && (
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
        <MultilineTextInput
          numberOfLines={4}
          value={notes}
          onChangeText={setNotes}
          inputStyles={{ minHeight: 120, marginTop: 8, marginBottom: 8 }}
        />

        <Button
          text="Update & Initialize Schedule"
          onPress={getPayload}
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
