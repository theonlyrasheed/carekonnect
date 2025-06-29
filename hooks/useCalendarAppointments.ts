import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { DateType } from "react-native-ui-datepicker";
import { DateTime } from "luxon";
import { fetchMyAppointments } from "@/services/appointment.service";
import { IAppointment } from "@/interfaces/appointments";

export interface UseCalendarAppointmentsProps {
  doctorId?: string;
  enableRealData?: boolean;
  customAvailableDates?: string[];
  dateRange?: {
    startDate: Date;
    endDate: Date;
  };
}

export interface CalendarAppointmentData {
  selectedDate: DateType;
  setSelectedDate: (date: DateType) => void;
  appointmentsForSelectedDate: IAppointment[];
  isDateAvailable: (date: DateType) => boolean;
  getAppointmentCountForDate: (date: DateType) => number;
  availableDates: string[];
  appointmentsByDate: Record<string, IAppointment[]>;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}


export const useCalendarAppointments = ({
  doctorId,
  enableRealData = false,
  customAvailableDates,
  dateRange,
}: UseCalendarAppointmentsProps = {}): CalendarAppointmentData => {
  const [selectedDate, setSelectedDate] = useState<DateType>();

  // Default date range (current month + next 2 months)
  const defaultDateRange = useMemo(
    () => ({
      startDate: DateTime.now().startOf("month").toJSDate(),
      endDate: DateTime.now().plus({ months: 2 }).endOf("month").toJSDate(),
    }),
    []
  );

  const effectiveDateRange = dateRange || defaultDateRange;

  const appointmentsQuery = useQuery({
    queryKey: ["calendar-appointments", doctorId, effectiveDateRange],
    queryFn: () =>
      fetchMyAppointments({
        limit: 100,
        page: 1,
        // Note: Add date range parameters if your API supports them in the future
      }),
    enabled: enableRealData,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: false,
  });

  // Mock data for development/testing
  const mockAppointmentsByDate: Record<string, IAppointment[]> = {
    "2025-06-30": [
      {
        id: "1",
        hospitalName: "City General Hospital",
        appointmentDate: "2025-06-30 09:00 AM",
        appointmentStartAt: "09:00",
        doctorName: "Dr. Sarah Johnson",
        firstName: "John",
        lastName: "Doe",
        appointmentStatus: "confirmed",
        paymentStatus: "paid",
      },
      {
        id: "2",
        hospitalName: "Metro Health Center",
        appointmentDate: "2025-06-30 02:30 PM",
        appointmentStartAt: "14:30",
        doctorName: "Dr. Michael Chen",
        firstName: "Jane",
        lastName: "Smith",
        appointmentStatus: "pending",
        paymentStatus: "unpaid",
      },
    ],
    "2025-07-01": [
      {
        id: "3",
        hospitalName: "Wellness Clinic",
        appointmentDate: "2025-07-01 10:15 AM",
        appointmentStartAt: "10:15",
        doctorName: "Dr. Emily Rodriguez",
        firstName: "Robert",
        lastName: "Wilson",
        appointmentStatus: "upcoming",
        paymentStatus: "paid",
      },
    ],
    "2025-07-02": [
      {
        id: "4",
        hospitalName: "Family Care Center",
        appointmentDate: "2025-07-02 11:00 AM",
        appointmentStartAt: "11:00",
        doctorName: "Dr. David Brown",
        firstName: "Lisa",
        lastName: "Anderson",
        appointmentStatus: "confirmed",
        paymentStatus: "paid",
      },
      {
        id: "5",
        hospitalName: "Specialist Medical Group",
        appointmentDate: "2025-07-02 03:45 PM",
        appointmentStartAt: "15:45",
        doctorName: "Dr. Jennifer Lee",
        firstName: "Mark",
        lastName: "Taylor",
        appointmentStatus: "confirmed",
        paymentStatus: "paid",
      },
    ],
  };

  const mockAvailableDates = [
    "2025-06-30",
    "2025-07-01",
    "2025-07-02",
    "2025-07-03",
    "2025-07-07",
    "2025-07-08",
    "2025-07-09",
    "2025-07-10",
    "2025-07-14",
    "2025-07-15",
    "2025-07-16",
    "2025-07-17",
    "2025-07-21",
    "2025-07-22",
    "2025-07-23",
  ];

  const appointmentsByDate = useMemo(() => {
    if (enableRealData && appointmentsQuery.data?.data) {
      const grouped: Record<string, IAppointment[]> = {};

      appointmentsQuery.data.data.forEach((appointment: any) => {
        // Extract date from appointment data
        const appointmentDate = appointment.appointmentDate || appointment.date;
        const dateKey = DateTime.fromJSDate(new Date(appointmentDate)).toFormat(
          "yyyy-MM-dd"
        );

        if (!grouped[dateKey]) {
          grouped[dateKey] = [];
        }
        grouped[dateKey].push({
          id: appointment.id,
          hospitalName: appointment.hospitalName || "Unknown Hospital",
          appointmentDate: appointment.appointmentDate,
          appointmentStartAt: appointment.appointmentStartAt,
          doctorName: appointment.doctorName || "Unknown Doctor",
          firstName: appointment.firstName,
          lastName: appointment.lastName,
          appointmentStatus: appointment.appointmentStatus,
          paymentStatus: appointment.paymentStatus,
        });
      });

      return grouped;
    }

    return mockAppointmentsByDate;
  }, [enableRealData, appointmentsQuery.data]);

  // Determine available dates
  const availableDates = useMemo(() => {
    if (customAvailableDates) {
      return customAvailableDates;
    }

    if (enableRealData) {
      // For real data, available dates are dates with appointments + predefined schedule
      return Object.keys(appointmentsByDate);
    }

    return mockAvailableDates;
  }, [customAvailableDates, enableRealData, appointmentsByDate]);

  // Get appointments for selected date
  const appointmentsForSelectedDate = useMemo(() => {
    if (!selectedDate) return [];
    const dateKey = DateTime.fromJSDate(
      new Date(selectedDate as string)
    ).toFormat("yyyy-MM-dd");
    return appointmentsByDate[dateKey] || [];
  }, [selectedDate, appointmentsByDate]);

  // Check if a date is available
  const isDateAvailable = (date: DateType): boolean => {
    const dateKey = DateTime.fromJSDate(new Date(date as string)).toFormat(
      "yyyy-MM-dd"
    );
    return availableDates.includes(dateKey);
  };

  // Get appointment count for a specific date
  const getAppointmentCountForDate = (date: DateType): number => {
    const dateKey = DateTime.fromJSDate(new Date(date as string)).toFormat(
      "yyyy-MM-dd"
    );
    return appointmentsByDate[dateKey]?.length || 0;
  };

  return {
    selectedDate,
    setSelectedDate,
    appointmentsForSelectedDate,
    isDateAvailable,
    getAppointmentCountForDate,
    availableDates,
    appointmentsByDate,
    isLoading: enableRealData ? appointmentsQuery.isLoading : false,
    error: enableRealData ? appointmentsQuery.error : null,
    refetch: enableRealData ? appointmentsQuery.refetch : () => {},
  };
};
