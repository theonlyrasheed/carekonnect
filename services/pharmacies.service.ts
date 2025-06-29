import { IPharmacy, ISinglePharmacy, IPharmacyDrug } from "@/interfaces/pharmacy";
import ApiService from "./api.service";
import { IPaginationMeta } from "@/interfaces/general";
import { IMedication } from "@/interfaces/medication";

interface IPharmacyData {
  meta: IPaginationMeta;
  data: IPharmacy[];
}

export async function fetchPharmacies(limit: number): Promise<IPharmacyData | null> {
  try {
    return ApiService.get<IPharmacyData>(`/pharmacies/?page=1&limit=${limit}`);
  } catch (error) {
    throw error;
  }
}

export async function fetchPharmacyById(id: string): Promise<IPharmacy | null> {
  try {
    return ApiService.get<IPharmacy>(`/pharmacies/${id}`);
  } catch (error) {
    throw error;
  }
}

export async function fetchPharmacyDrugs(pharmacyId: string): Promise<{data: IPharmacyDrug[]} | null> {
  try {
    return ApiService.get<{data: IPharmacyDrug[]}>(`/inventory/?pharmacyId=${pharmacyId}`);
  } catch (error) {
    throw error;
  }
}

export async function searchPharmacyDrugs(pharmacyId: string, query: string): Promise<{data: IPharmacyDrug[]} | null> {
  try {
    return ApiService.get<{data: IPharmacyDrug[]}>(`/inventory/?pharmacyId=${pharmacyId}&search=${query}`);
  } catch (error) {
    throw error;
  }
}

export async function fetchPharmacyDrugById(inventoryId: string): Promise<IMedication | null> {
  try {
    return ApiService.get<IMedication>(`/inventory/${inventoryId}`);
  } catch (error) {
    throw error;
  }
}