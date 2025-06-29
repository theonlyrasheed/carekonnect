import { IPaginationMeta } from "@/interfaces/general";
import ApiService from "./api.service";
import { ILaboratory } from "@/interfaces/laboratory";

interface ILaboratoryData {
  meta: IPaginationMeta;
  data: ILaboratory[];
}

export function fetchAllLaboratories(): Promise<ILaboratoryData | null> {
  try {
    return ApiService.get("/lab");
  } catch (error) {
    throw error;
  }
}

export function searchLaboratories(query: string): Promise<ILaboratoryData | null> {
  try {
    return ApiService.get(`/lab/?search=${query}`);
  } catch (error) {
    throw error;
  }
}

export function fetchLaboratoryById(id: string): Promise<any | null> {
  try {
    return ApiService.get<ILaboratory>(
      `/lab/${id}`
    );
  } catch (error) {
    throw error;
  }
}

export function fetchLaboratoryTestsById(id: string): Promise<any | null> {
  try {
    return ApiService.get<ILaboratory>(
      `/lab/tests/${id}`
    );
  } catch (error) {
    throw error;
  }
}

export function fetchSingleTestById(id: string): Promise<any | null> {
  try {
    return ApiService.get<ILaboratory>(
      `/lab/tests/show/${id}`
    );
  } catch (error) {
    throw error;
  }
}