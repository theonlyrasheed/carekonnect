import { IMedication } from "@/interfaces/medication";
import ApiService from "./api.service";
import { IPaginationMeta } from "@/interfaces/general";
import { IPrescription } from "@/interfaces/prescription";

interface IMedicationData {
  meta: IPaginationMeta;
  data: IMedication[];
}

export async function fetchMyPrescriptions(): Promise<IPrescription[] | null> {
  try {
    return ApiService.get<IPrescription[]>(`/pharmacies/prescriptions/me`);
  } catch (error) {
    throw error;
  }
}

interface IPrescriptionPayload {
  userId: string;
  appointmentId?: string;
  dose: string;
  name: string;
  quantity: number;
  duration: string;
  frequency: string;
  notes?: string;
}

export async function addPrescription(
  payload: IPrescriptionPayload
): Promise<IPrescription | null> {
  try {
    return ApiService.post<IPrescription>(`/prescriptions`, payload);
  } catch (error) {
    throw error;
  }
}


export async function fetchPatientPrescriptions(
  patientId: string
): Promise<IPrescription[] | null> {
  try {
    return ApiService.get<IPrescription[]>(`/prescriptions/patient/${patientId}`);
  } catch (error) {
    throw error;
  }
}