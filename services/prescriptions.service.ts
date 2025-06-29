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
  inventoryId: string;
  inventoryDoseId: string;
  dosageInstructions: string;
  quantity: number;
  duration: string;
  notes?: string;
}

export async function addPrescription(
  payload: IPrescriptionPayload
): Promise<IPrescription | null> {
  try {
    return ApiService.post<IPrescription>(`/pharmacies/prescriptions`, payload);
  } catch (error) {
    throw error;
  }
}
