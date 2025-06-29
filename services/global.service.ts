import ApiService from "./api.service";
import { IDoctorUser } from "@/interfaces/doctors";
import { IPagination } from "@/interfaces/Pagination";
import { ILaboratory } from "@/interfaces/laboratory";
import { IPharmacy } from "@/interfaces/pharmacy";

export async function fetchTopSpecialist(
  params: any
): Promise<IPagination<IDoctorUser> | null> {
  try {
    return ApiService.get<IPagination<IDoctorUser>>(
      "/global/top-specialists",
      params
    );
  } catch (error) {
    throw error;
  }
}

interface IGlobalSearchApiResponse {
  doctor: IDoctorUser[];
  pharmacy: IPharmacy[];
  lab: ILaboratory[];
}

export async function fetchSearchItems(
  searchItem: string
): Promise<IGlobalSearchApiResponse | null> {
  try {
    return ApiService.get<IGlobalSearchApiResponse>(
      `/global/search?search=${searchItem}`
    );
  } catch (error) {
    throw error;
  }
}
