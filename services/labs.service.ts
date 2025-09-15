import ApiService from "./api.service";
import { IPaginationMeta } from "@/interfaces/general";

export interface ITestRecommendationUser {
  id: string;
  firstName: string;
  lastName: string;
}

export interface ITestRecommendation {
  id: string;
  name: string;
  category: string;
  comment?: string | null;
  followUpAppointment?: string | null; 
  user?: ITestRecommendationUser;
  appointment?: any; 
  createdAt?: string;
}

export interface IPaginatedTestRecommendations {
  meta: IPaginationMeta;
  data: ITestRecommendation[];
}


export async function createPrescriptionAndTests(payload: any): Promise<any> {
  try {
    return await ApiService.post(`/doctors/prescriptions-and-tests`, payload);
  } catch (error) {
    throw error;
  }
}


export async function getTestRecommendations(params?: {
  page?: number;
  limit?: number;
  sortBy?: string; // defaults: createdAt
  sortOrder?: "asc" | "desc";
  appointmentId?: string;
  patientId?: string;
}): Promise<IPaginatedTestRecommendations | null> {
  try {
    return await ApiService.get(`/doctors/test-recommendations`, params);
  } catch (error) {
    throw error;
  }
}

export async function getTestRecommendationById(id: string): Promise<ITestRecommendation | null> {
  try {
    return await ApiService.get(`/doctors/test-recommendations/${id}`);
  } catch (error) {
    throw error;
  }
}
