import { IEmergencyContact } from "@/interfaces/emergency";
import ApiService from "./api.service";

interface IEmergencyContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  relationship?: string;
  emergencyId?: string;
}
export const updateEmergencyContact = (
  payload: IEmergencyContactPayload
): Promise<IEmergencyContact | null> => {
  if (!payload.emergencyId) {
    throw new Error("Emergency contact id is required");
  }
  try {
    return ApiService.put(`/emergency/${payload.emergencyId}`, payload);
  } catch (error) {
    throw error;
  }
};

export const fetchEmergencyContacts = (): Promise<
  IEmergencyContact[] | null
> => {
  try {
    return ApiService.get<IEmergencyContact[]>("/emergency");
  } catch (error) {
    throw error;
  }
};

export const createEmergencyContact = (payload: IEmergencyContactPayload) => {
  try {
    return ApiService.post("/emergency", payload);
  } catch (error) {
    throw error;
  }
};
