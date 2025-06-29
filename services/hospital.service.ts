import ApiService from "./api.service";
import type { IHospital, IHospitalProfile } from "@/interfaces/hospital";

export const fetchHospitals = async(query?: "all" | "recent" | "mostVisited") => {
    try {
        return ApiService.get<{data: IHospital[]}>(
          `/organizations?orderBy=${query ?? "all"}`
        );
      } catch (error) {
        throw error;
      }
}

export const fetchHospitalById = async(id: string) => {
    try {
        return ApiService.get<IHospitalProfile>(
          `/organizations/${id}`
        );
      } catch (error) {
        throw error;
      }
}