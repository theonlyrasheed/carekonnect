import { IUser } from "@/interfaces/user-account";
import ApiService from "./api.service";
import {
  IDoctorUser,
  ISpecialization,
  ITimeAvailability,
} from "@/interfaces/doctors";
import { IPaginationMeta, IServices } from "@/interfaces/general";
import { IAppointment, IAppointmentSlot } from "@/interfaces/appointments";

//  const payload = {
//       userId: user?.id,
//       startDateTime: selectedDate,
//       endDateTime,
//       duration: selectedDuration,
//       isRecurring: false,
//       recurringDays: null,
//       isAvailable: true,
//       createdByAdmin: false,
//       notes: "Available for meetings in the morning.",
//       fee: 12000,
//     };
// New schedule schema (while keeping the old type for backward compatibility where needed)
export interface IScheduleTimeSlot {
  startTime: string; // e.g. "09:00"
  endTime: string;   // e.g. "17:00"
}

export interface IScheduleDay {
  day: string; // Mon | Tue | ...
  isAvailable: boolean;
  timeSlots: IScheduleTimeSlot[];
}

export interface ICreateSchedulePayload {
  title: string;
  notes?: string;
  duration: number; // minutes per appointment
  timeGap: number; // minutes between appointments
  fee: number;
  followUpFee: number;
  specializedFee: number;
  repeatFrequency: "weekly" | "daily" | "monthly";
  isRecurring: boolean;
  isAvailable: boolean;
  createdByAdmin: boolean;
  schedule: IScheduleDay[];
  userId?: string; // optional: some backends may require this at top-level
}

// Legacy payload for bulk creation (still used elsewhere in app possibly)
interface ICreateAvailabilityPayload {
  timeAvailabilities: {
    userId: string;
    startDateTime: string;
    endDateTime: string;
    duration: number;
    isRecurring: boolean;
    recurringDays?: string[] | null;
    isAvailable: boolean;
    createdByAdmin: boolean;
    notes?: string;
    fee?: number;
    followUpFee: number;
    specializedFee: number;
  }[];
}
export async function createAvailabilities(
  payload: ICreateAvailabilityPayload | ICreateSchedulePayload
): Promise<ITimeAvailability[] | null> {
  try {
    return ApiService.post<ITimeAvailability[]>(`/availabilities/schedule`, payload);
  } catch (error) {
    throw error;
  }
}

export async function fetchAvailabilities(
  payload: ICreateAvailabilityPayload
): Promise<ITimeAvailability[] | null> {
  try {
    return ApiService.post<ITimeAvailability[]>(`/availabilities`, payload);
  } catch (error) {
    throw error;
  }
}
 
