import { IVital } from "@/interfaces/vitals";
import ApiService from "./api.service";

export const fetchAllVitals = async (): Promise<IVital[] | null> => {
  return ApiService.get<IVital[]>(`/vitals`);
};

export interface IVitalsPayload {
  heartRate?: number;
  bloodPressure?: string;
  temperature?: number;
  oxygenSaturation?: number;
  respiratoryRate?: number;
  notes?: string;
  weight?: number;
  weightUnit?: string;
  height?: number;
  heightUnit?: string;
  vitalId?: string;
  meta?: Record<string, any>;
}

export const updateVitalsApi = async (
  payload: IVitalsPayload
): Promise<IVital | null> => {
  if (!payload.vitalId) {
    throw new Error("Vital ID is required to update vitals");
  }
  try {
    return ApiService.put(`/vitals/${payload.vitalId}`, payload);
  } catch (error) {
    throw error;
  }
};

export const createVitalsApi = async (
  payload: IVitalsPayload
): Promise<IVital | null> => {
  try {
    return ApiService.post("/vitals", payload);
  } catch (error) {
    throw error;
  }
};
