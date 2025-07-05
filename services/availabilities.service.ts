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
    specializedFee: number
  }[];
}
export async function createAvailabilities(
  payload: ICreateAvailabilityPayload
): Promise<ITimeAvailability[] | null> {
  try {
    return ApiService.post<ITimeAvailability[]>(`/availabilities`, payload);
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
 
