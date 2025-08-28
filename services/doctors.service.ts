import ApiService from "./api.service";
import {
  IDoctorstats,
  IDoctorUser,
  ISpecialization,
} from "@/interfaces/doctors";
import { IPaginationMeta, IServices } from "@/interfaces/general";
import { IAppointmentSlot } from "@/interfaces/appointments";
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

export async function fetchDoctorStats(): Promise<IDoctorstats | null> {
  try {
    return ApiService.get<IDoctorstats>(`/dashboard/stats`);
  } catch (error) {
    throw error;
  }
}

export async function fetchDoctorDetails(
  doctorDetailId: string
): Promise<IDoctorDetail | null> {
  try {
    const doctor = await ApiService.get<IDoctorUser>(
      `/doctors/${doctorDetailId}`
    );
    return doctor?.doctorDetails ?? null;
  } catch (error) {
    throw error;
  }
}

// Update logged-in doctor's profile
export async function updateDoctorProfile(payload: any): Promise<any> {
  try {
    return ApiService.patch(`/doctors`, payload);
  } catch (error) {
    throw error;
  }
}
