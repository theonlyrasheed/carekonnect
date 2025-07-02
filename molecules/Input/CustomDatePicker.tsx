import React from "react";
import { ViewStyle } from "react-native";
import DateTimePicker, {
  DateType,
  useDefaultStyles,
  CalendarComponents,
} from "react-native-ui-datepicker";
import { theme } from "@/constants/theme";

const colors = theme.colors;

export interface ICustomDatePickerProps {
  // Core functionality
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
    selected: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
      ...defaultStyles.selected,
    },
    today: {
      borderColor: colors.primary2,
      borderWidth: 1,
      ...defaultStyles.today,
    },
    selected_label: {
      color: colors.white,
      ...defaultStyles.selected_label,
    },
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

export default CustomDatePicker;
