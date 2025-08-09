import { IUser } from "@/interfaces/user-account";
import ApiService from "./api.service";
import {
  IDoctorUser,
  ISpecialization,
  ITimeAvailability,
} from "@/interfaces/doctors";
import { IPaginationMeta, IServices } from "@/interfaces/general";
import { IAppointment, IAppointmentSlot } from "@/interfaces/appointments";
import { IPatient } from "@/interfaces/patient";
import { IDoctorDetail } from "@/interfaces/doctors";

export async function fetchAllDoctors(
  params?: Record<any, any>
): Promise<{ doctor: IDoctorUser[] } | null> {
  try {
    return ApiService.get<{ doctor: IDoctorUser[] }>("/doctors", params);
  } catch (error) {
    throw error;
  }
}

export async function fetchDoctorById(id: string): Promise<IDoctorUser | null> {
  try {
    return ApiService.get<IDoctorUser>(`/doctors/${id}`);
  } catch (error) {
    throw error;
  }
}

export async function fetchServices(): Promise<IServices[] | null> {
  try {
    return ApiService.get<IServices[]>(`/enums/services`);
  } catch (error) {
    throw error;
  }
}

interface ITimeAvailabilityData {
  meta: IPaginationMeta;
  data: { appointmentSlot: IAppointmentSlot };
}
export async function fetchAvailabilities(
  doctorProfileId: string
): Promise<ITimeAvailabilityData | null> {
  try {
    return ApiService.get<ITimeAvailabilityData>(
      `/availabilities/${doctorProfileId}`
    );
  } catch (error) {
    throw error;
  }
}

export async function fetchSpecializations(): Promise<
  ISpecialization[] | null
> {
  try {
    return ApiService.get<ISpecialization[]>(`/enums/specializations`);
  } catch (error) {
    throw error;
  }
}

export async function fetchDoctorStats() {
  try {
    return ApiService.get(`/stats/doctors`);
  } catch (error) {
    throw error;
  }
}

// Fetch only the doctor details (IDoctorDetail) using the doctors endpoint id
export async function fetchDoctorDetails(
  doctorDetailId: string
): Promise<IDoctorDetail | null> {
  try {
    const doctor = await ApiService.get<IDoctorUser>(`/doctors/${doctorDetailId}`);
    return doctor?.doctorDetails ?? null;
  } catch (error) {
    throw error;
  }
}
