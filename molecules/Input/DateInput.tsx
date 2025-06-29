import React, { useState, useEffect } from "react";
import { ICustomInput } from "./CustomInput";
import CustomInput from "@/components/global/Inputs/TextInput";
import {
  Modal,
  Pressable,
  StyleSheet,
  View,
  TouchableOpacity,
  FlatList,
  Text,
  Platform,
} from "react-native";
import DateTimePickerCom from "react-native-ui-datepicker";

import { theme } from "@/constants/theme";
import { ThemedView } from "@/components/ThemedView";
import { Icon } from "@rneui/themed";
import Button from "@/components/global/Button";
import { maxMinDate, minDate } from "@/utils/maxMinDate";
import { ThemedText } from "@/components/atoms/ThemedText";
import { LineBreak } from "@/components/LineBreak";
import { useDefaultStyles } from "react-native-ui-datepicker";
import { DateTime } from "luxon";
import Entypo from "@expo/vector-icons/Entypo";
import { Colors } from "@/constants/Colors";

export const DateInput: React.FC<ICustomInput> = ({
  value,
  onChange,
  mode,
  ...props
}) => {
  const [field, setField] = useState<string>(value || "");
  const [open, setOpen] = useState(false);
  const [newDate, setNewDate] = useState<Date | null>(null);
  const [showYearPicker, setShowYearPicker] = useState(false);

  const onDateChange = (date: Date) => {
    const luxonDate = DateTime.fromJSDate(date);
    setField(luxonDate.toISO() as string);
    onChange?.(luxonDate.toFormat("yyyy-MM-dd"));
    setNewDate(date);
  };

  const humanDate = React.useMemo(() => {
    if (!field) return "";
    const dt = DateTime.fromISO(field);
    if (
      props.name?.toLowerCase()?.includes("year") &&
      !newDate &&
      showYearPicker
    )
      return dt.year.toString();
    if (props.type?.toLowerCase()?.includes("time"))
      return dt.toLocaleString(DateTime.DATETIME_MED);
    return dt.isValid
      ? dt.toLocaleString(DateTime.DATE_MED)
      : DateTime.now().toLocaleString(DateTime.DATE_MED);
  }, [field, newDate, showYearPicker, props.name, props.type]);

  const maxD = props.validationOptions?.maxDate || maxMinDate(props.name);
  const minD = props.validationOptions?.minDate || minDate(props.name);

  return (
    <>
      {open && (
        <Modal
          visible={open}
          animationType="slide"
          onRequestClose={() => {
            setOpen(false);
            setShowYearPicker(false);
          }}
        >
          <View style={styles.modalContent}>
            <Pressable
              onPress={() => {
                setOpen(false);
                setShowYearPicker(false);
              }}
              style={styles.close}
            >
              <Icon
                size={32}
                type="ionicon"
                color={theme.colors.black}
                name="close"
              />
            </Pressable>
            <LineBreak />
            <ThemedText type="title" size={20}>
              {props.label}
            </ThemedText>
            <LineBreak />
            {/* Move year toggle to top */}
            <TouchableOpacity
              style={styles.yearToggle}
              onPress={() => {
                setShowYearPicker(true);
                setNewDate(null);
              }}
            >
              <Text style={styles.yearToggleText}>Select Year</Text>
            </TouchableOpacity>
            <LineBreak />
            {/* Toggle between date/time picker and year picker */}
            {showYearPicker ? (
              <YearPicker
                selectedYear={
                  field
                    ? DateTime.fromISO(field).year
                    : new Date().getFullYear()
                }
                onSelectYear={(year) => {
                  const dt = DateTime.fromObject({ year, month: 1, day: 1 });
                  setField(dt.toISO());
                  onChange?.(dt.toFormat("yyyy-MM-dd"));
                  setShowYearPicker(false);
                }}
                startYear={1920}
                endYear={new Date().getFullYear()}
              />
            ) : props.type?.toLowerCase()?.includes("time") && newDate ? (
              <CustomDate
                date={new Date(field)}
                onDateChange={onDateChange}
                type="time"
                timePicker
              />
            ) : (
              <CustomDate
                date={field ? new Date(field) : new Date()}
                onDateChange={onDateChange}
                type="date"
                maxDate={maxD}
                minDate={minD}
              />
            )}
            {field && (
              <Button
                onPress={() => {
                  setOpen(false);
                  setShowYearPicker(false);
                  setNewDate(null);
                }}
              >
                Done
              </Button>
            )}
          </View>
        </Modal>
      )}
      <TouchableOpacity onPress={() => setOpen(true)}>
        <CustomInput
          showIcon="calendar"
          {...props}
          readOnly
          value={humanDate}
          onPress={() => setOpen(true)}
          onFocus={() => setOpen(true)}
          onIconPress={() => setOpen(true)}
        />
      </TouchableOpacity>
    </>
  );
};

// YearPicker component using FlatList to render a large range of years
interface YearPickerProps {
  selectedYear: number;
  onSelectYear: (year: number) => void;
  startYear: number;
  endYear: number;
}

const YearPicker: React.FC<YearPickerProps> = ({
  selectedYear,
  onSelectYear,
  startYear,
  endYear,
}) => {
  const years = Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => startYear + i,
  );

  return (
    <FlatList
      data={years}
      keyExtractor={(item) => item.toString()}
      initialScrollIndex={years.indexOf(selectedYear)}
      getItemLayout={(_, index) => ({ length: 50, offset: 50 * index, index })}
      style={{ flex: 1 }}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => onSelectYear(item)}
          style={[
            styles.yearItem,
            item === selectedYear && styles.selectedYearItem,
          ]}
        >
          <Text
            style={[
              styles.yearText,
              item === selectedYear && styles.selectedYearText,
            ]}
          >
            {item}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
};

interface CustomDateProps {
  date: Date | string;
  onDateChange: (date: Date) => void;
  type?: "date" | "time";
  range?: boolean;
  minDate?: string | Date;
  maxDate?: string | Date;
  enabledDates?: (string | Date)[];
  mode?: "single" | "range" | "multiple";
  timePicker?: boolean;
}

export function CustomDate(props: CustomDateProps) {
  const d = new Date(props.date as any);
  const [date, setDate] = useState<Date>(
    isNaN(d.getTime()) ? (props.maxDate as Date) || new Date() : d,
  );
  const defaultStyles = useDefaultStyles();

  const handleChange = ({ date: d }: { date: Date }) => {
    setDate(d);
    props.onDateChange(d);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.content}>
        <DateTimePickerCom
          initialView={props.timePicker ? "time" : "month"}
          {...props}
          mode={props.range ? "range" : props.mode || "single"}
          date={date}
          onChange={handleChange}
          // navigationPosition={"right"}
          styles={{
            ...defaultStyles,

            button_prev: styles.nextPrevButton,
            button_next: styles.nextPrevButton,
            // header: styles.monthYear,
            month_selector_label: styles.activeLabel,
            year_selector_label: styles.activeLabel,

            today: {
              borderRadius: 100,
              borderWidth: 1,
            },
            today_label: styles.monthYearLabel,
            selected_month: styles.monthYear,
            selected_month_label: styles.monthYearText,
            selected_year: styles.monthYear,
            selected_year_label: styles.monthYearText,
            month_label: styles.monthYearLabel,
            year_label: styles.monthYearLabel,
            active_year_label: styles.selectedYearText,
            active_year: styles.selectedYearText,
            // day_label: styles.selectedYearText,
            day_label: styles.monthYearLabel,
            time_selector: styles.monthYear,
            selected: styles.selected,
            selected_label: styles.selectedYearText,
          }}
        />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    zIndex: 1,
  },
  content: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
    position: "absolute",
    top: 0,
  },
  modalContent: {
    flex: 1,
    paddingTop: 75,
    paddingBottom: 37,
    paddingHorizontal: 25,
    backgroundColor: theme.light.white,
  },
  close: { alignItems: "flex-start", marginBottom: 30 },
  yearItem: { height: 50, justifyContent: "center", alignItems: "center" },
  selectedYearItem: { backgroundColor: theme.light.primary, borderRadius: 4 },
  yearText: { fontSize: 18, color: theme.light.text },
  selectedYearText: { color: theme.light.white, fontWeight: "bold" },
  yearToggle: { padding: 12, alignItems: "center", marginBottom: 10 },
  yearToggleText: {
    color: theme.light.primary,
    fontSize: 16,
    fontWeight: "500",
  },
  monthYearLabel: {
    color: theme.light.primary,
    fontFamily: "Roboto_500Medium",
  },
  activeLabel: {
    color: theme.light.primary,
    fontFamily: "Roboto_700Bold",
    fontSize: 18,
  },
  monthYear: { backgroundColor: theme.light.primary },
  monthYearText: { color: theme.light.white },
  selected: { backgroundColor: theme.light.primary, borderRadius: 66 },
  nextPrevButton: {
    backgroundColor:
      Platform.OS === "android"
        ? Colors.OTHERS.primary
        : Colors.OTHERS.mainBackground,
    borderColor: Colors.OTHERS.primary,
    borderWidth: 1,
    borderRadius: 100,
    height: 30,
    width: 30,
    justifyContent: "center",
    alignItems: "center",
  },
});
