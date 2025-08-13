import React from "react";
import { Platform, StyleSheet, View, ViewStyle } from "react-native";
import DateTimePicker, {
  DateType,
  useDefaultStyles,
  CalendarComponents,
} from "react-native-ui-datepicker";
import { theme } from "@/constants/theme";
import { Colors } from "@/constants/Colors";

const CustomDatePickerContaier = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>{children}</View>
    </View>
  );
};

export interface ICustomDatePickerProps {
  mode?: "single" | "range" | "multiple";
  value?: DateType | { startDate?: DateType; endDate?: DateType } | DateType[];
  onChange?: (params: any) => void;

  // Date constraints
  minDate?: DateType;
  maxDate?: DateType;
  enabledDates?: DateType[] | ((date: DateType) => boolean);
  disabledDates?: DateType[] | ((date: DateType) => boolean);

  // Calendar configuration
  calendar?: "gregory" | "jalali";
  firstDayOfWeek?: number; // 0-6 (0 = Sunday, 6 = Saturday)
  initialView?: "day" | "month" | "year" | "time";

  // Time picker
  timePicker?: boolean;
  use12Hours?: boolean;

  // Range mode specific
  minRange?: number; // minimum allowed nights/days
  maxRange?: number; // maximum allowed nights/days

  // Multiple mode specific
  maxSelectable?: number; // maximum allowed days to select
  multiRangeMode?: boolean;

  // Appearance
  showOutsideDays?: boolean;
  navigationPosition?: "around" | "right" | "left";
  containerHeight?: number;
  weekdaysHeight?: number;
  weekdaysFormat?: "short" | "full" | "min";
  monthsFormat?: "short" | "full";
  monthCaptionFormat?: "short" | "full";
  hideHeader?: boolean;
  hideWeekdays?: boolean;
  disableMonthPicker?: boolean;
  disableYearPicker?: boolean;

  // Styling
  style?: ViewStyle;
  customStyles?: any;

  // Localization
  locale?: string;
  timeZone?: string;

  // Custom components
  components?: CalendarComponents;

  // Callbacks
  onMonthChange?: (month: number) => void;
  onYearChange?: (year: number) => void;
}

const CustomDatePicker: React.FC<ICustomDatePickerProps> = ({
  mode = "single",
  value,
  onChange,
  minDate,
  maxDate,
  enabledDates,
  disabledDates,
  calendar = "gregory",
  firstDayOfWeek = 0,
  initialView = "day",
  timePicker = false,
  use12Hours = false,
  minRange,
  maxRange,
  maxSelectable,
  multiRangeMode = false,
  showOutsideDays = true,
  navigationPosition = "around",
  containerHeight,
  weekdaysHeight,
  weekdaysFormat = "short",
  monthsFormat = "full",
  monthCaptionFormat = "full",
  hideHeader = false,
  hideWeekdays = false,
  disableMonthPicker = false,
  disableYearPicker = false,
  style,
  customStyles,
  locale = "en",
  timeZone,
  components,
  onMonthChange,
  onYearChange,
}) => {
  const defaultStyles = useDefaultStyles();

  // Merge default styles with custom styles and theme colors
  const mergedStyles = {
    ...defaultStyles,

    button_prev: styles.nextPrevButton,
    button_next: styles.nextPrevButton,
    month_selector_label: styles.activeLabel,
    year_selector_label: styles.activeLabel,

    // Make 'today' look like any other day unless selected
    today: {
      borderWidth: 0,
      backgroundColor: 'transparent',
    },
    today_label: undefined,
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
    ...customStyles,
  };

  // Handle different modes and render appropriate component
  if (mode === "single") {
    const singleValue = value as DateType;
    return (
      <DateTimePicker
        mode="single"
        date={singleValue}
        onChange={({ date }: { date: DateType }) => onChange?.({ date })}
        timePicker={timePicker}
        use12Hours={use12Hours}
        calendar={calendar}
        minDate={minDate}
        maxDate={maxDate}
        enabledDates={enabledDates}
        disabledDates={disabledDates}
        firstDayOfWeek={firstDayOfWeek}
        initialView={initialView}
        showOutsideDays={showOutsideDays}
        navigationPosition={navigationPosition}
        containerHeight={containerHeight}
        weekdaysHeight={weekdaysHeight}
        weekdaysFormat={weekdaysFormat}
        monthsFormat={monthsFormat}
        monthCaptionFormat={monthCaptionFormat}
        hideHeader={hideHeader}
        hideWeekdays={hideWeekdays}
        disableMonthPicker={disableMonthPicker}
        disableYearPicker={disableYearPicker}
        locale={locale}
        timeZone={timeZone}
        styles={mergedStyles}
        style={style}
        components={components}
        onMonthChange={onMonthChange}
        onYearChange={onYearChange}
      />
    );
  }

  if (mode === "range") {
    const rangeValue =
      (value as { startDate?: DateType; endDate?: DateType }) || {};
    return (
      <CustomDatePickerContaier>
        <DateTimePicker
          mode="range"
          startDate={rangeValue.startDate}
          endDate={rangeValue.endDate}
          onChange={({
            startDate,
            endDate,
          }: {
            startDate: DateType;
            endDate: DateType;
          }) => onChange?.({ startDate, endDate })}
          min={minRange}
          max={maxRange}
          calendar={calendar}
          minDate={minDate}
          maxDate={maxDate}
          enabledDates={enabledDates}
          disabledDates={disabledDates}
          firstDayOfWeek={firstDayOfWeek}
          initialView={initialView}
          showOutsideDays={showOutsideDays}
          navigationPosition={navigationPosition}
          containerHeight={containerHeight}
          weekdaysHeight={weekdaysHeight}
          weekdaysFormat={weekdaysFormat}
          monthsFormat={monthsFormat}
          monthCaptionFormat={monthCaptionFormat}
          hideHeader={hideHeader}
          hideWeekdays={hideWeekdays}
          disableMonthPicker={disableMonthPicker}
          disableYearPicker={disableYearPicker}
          locale={locale}
          timeZone={timeZone}
          styles={mergedStyles}
          style={style}
          components={components}
          onMonthChange={onMonthChange}
          onYearChange={onYearChange}
        />
      </CustomDatePickerContaier>
    );
  }

  if (mode === "multiple") {
    const multipleValue = (value as DateType[]) || [];
    return (
      <DateTimePicker
        mode="multiple"
        dates={multipleValue}
        onChange={({ dates }: { dates: DateType[] }) => onChange?.({ dates })}
        max={maxSelectable}
        multiRangeMode={multiRangeMode}
        calendar={calendar}
        minDate={minDate}
        maxDate={maxDate}
        enabledDates={enabledDates}
        disabledDates={disabledDates}
        firstDayOfWeek={firstDayOfWeek}
        initialView={initialView}
        showOutsideDays={showOutsideDays}
        navigationPosition={navigationPosition}
        containerHeight={containerHeight}
        weekdaysHeight={weekdaysHeight}
        weekdaysFormat={weekdaysFormat}
        monthsFormat={monthsFormat}
        monthCaptionFormat={monthCaptionFormat}
        hideHeader={hideHeader}
        hideWeekdays={hideWeekdays}
        disableMonthPicker={disableMonthPicker}
        disableYearPicker={disableYearPicker}
        locale={locale}
        timeZone={timeZone}
        styles={mergedStyles}
        style={style}
        components={components}
        onMonthChange={onMonthChange}
        onYearChange={onYearChange}
      />
    );
  }

  // Default fallback
  return null;
};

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
  // selected: { backgroundColor: theme.light.primary, borderRadius: 66 },
});

export default CustomDatePicker;
