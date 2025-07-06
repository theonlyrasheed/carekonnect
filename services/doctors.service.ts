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

export async function fetchAllPatientsForASpecificDoctor({
  limit,
}: {
  limit: number;
}): Promise<IPatient[] | null> {
  const params = new URLSearchParams();
  params.append("limit", limit.toString());
  try {
    return ApiService.get<IPatient[]>(`dashboard/doctor/patients?${params.toString()}`);
  } catch (error) {
    throw error;
  }
}
