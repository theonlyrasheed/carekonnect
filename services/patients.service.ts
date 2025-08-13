import { Order } from "@/interfaces/order";
import ApiService from "./api.service";
import { IPaginationMeta } from "@/interfaces/general";
import { IUser } from "@/interfaces/user-account";
import { IPatient, IMedicalHistoryRecord } from "@/interfaces/patient";
import { IVital } from "@/interfaces/vitals";

interface IOrderData {
  meta: IPaginationMeta;
  data: Order[];
}

export async function fetchAllPatientsForASpecificDoctor({
  limit,
}: {
  limit: number;
}): Promise<IPatient[] | null> {
  const params = new URLSearchParams();
  params.append("limit", limit.toString());
  try {
    return ApiService.get<IPatient[]>(
      `dashboard/doctor/patients?${params.toString()}`
    );
  } catch (error) {
    throw error;
  }
}

export async function fetchPatientDetailsById(
  patientId: string
): Promise<IPatient | null> {
  try {
    return ApiService.get<IPatient>(`/dashboard/patient/${patientId}`);
  } catch (error) {
    throw error;
  }
}

export async function fetchPatientVitalsByUserId(
  userId: string
): Promise<IVital[] | null> {
  try {
    return ApiService.get<IVital[]>(`/vitals/user/${userId}`);
  } catch (error) {
    throw error;
  }
}

export async function fetchPatientMedicalHistory(
  patientId: string
): Promise<IMedicalHistoryRecord | null> {
  try {
    return ApiService.get<IMedicalHistoryRecord>(
      `/medical-history?userId=${patientId}`
    );
  } catch (error) {
    throw error;
  }
}
