import { IAppointment } from "@/interfaces/appointments";
import ApiService from "./api.service";
import { IAppointmentApi } from "@/interfaces/doctors";
import { loader } from "@/libs/loader";
import { IPagination } from "@/interfaces/Pagination";
import { safeJSON } from "@/utils/safeJSON";

export interface IBookAppointmentPayload {
  selectedTime: string;
  bookedById?: string;
  timeAvailabilityId: string;
  notes: string;
}

export const bookAppointment = (payload: IBookAppointmentPayload) => {
  try {
    return ApiService.post<IAppointmentApi>(`/appointments/book`, payload);
  } catch (error) {
    throw error;
  }
};

export async function fetchAppointments(
  doctorId: string
): Promise<IAppointmentApi | null> {
  try {
    return ApiService.get<IAppointmentApi>(`/appointments/${doctorId}`);
  } catch (error) {
    throw error;
  }
}

export async function fetchMyAppointments(params?: {
  limit?: number;
  page?: number;
}): Promise<IPagination<IAppointmentApi> | null> {
  try {
    loader.noHttp();
    return ApiService.get<IPagination<IAppointmentApi>>(
      `/dashboard/appointments`,
      params
    );
  } catch (error) {
    throw error;
  }
}

export async function fetchAppointmentById(appointmentId: string) {
  try {
    return ApiService.get<IAppointmentApi>(`/appointments/${appointmentId}`);
  } catch (error) {
    throw error;
  }
}

export async function fetchMeetingAppointmentById(appointmentId: string) {
  try {
    const data = await ApiService.get<string>(
      `/appointments/${appointmentId}/call`
    );
    const json = decodeURIComponent(atob(data as string));
    return safeJSON(json) as IAppointmentApi & {
      sessionId: string;
      signature: string;
    };
  } catch (error) {
    throw error;
  }
}

export interface IRescheduleAppointmentPayload {
  appointmentId: string;
  newTimeAvailabilityId: string;
  startDateTime: string;
  notes: string;
}

export async function rescheduleAppointment(
  appointmentId: string,
  payload: IRescheduleAppointmentPayload
) {
  try {
    return ApiService.post<IAppointmentApi>(
      `/appointments/${appointmentId}/reschedule`,
      payload
    );
  } catch (error) {
    throw error;
  }
}

export async function cancelAppointment(payload: {
  reason: string;
  appointmentId: string;
}): Promise<IAppointmentApi | null> {
  try {
    return ApiService.post<IAppointmentApi>(`/appointments/cancel`, {
      notes: payload.reason,
      id: payload.appointmentId,
    });
  } catch (error) {
    throw error;
  }
}

export async function updateDoctorStatus(payload: {
  appointmentStatus: "accepted" | "cancelled" | "rejected";
  id: string;
}): Promise<any> {
  const reqPayload = {
    status: payload.appointmentStatus,
    id: payload.id,
  };
  console.log("Updating doctor status:", reqPayload);

  try {
    return ApiService.patch(`/appointments/${payload.id}/doctor-status`, reqPayload);
  } catch (error) {
    console.error("Error updating doctor status:", error);
    throw error;
  }
}
