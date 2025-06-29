import { IBookLabTest } from "@/interfaces/lab_test";
import ApiService from "./api.service";

export function fetchSingleBookLabTestById(id: string): Promise<any | null> {
  try {
    return ApiService.get<IBookLabTest>(
      `/lab/tests/show/${id}`
    );
  } catch (error) {
    throw error;
  }
}