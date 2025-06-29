import { Order } from "@/interfaces/order";
import ApiService from "./api.service";
import { IPaginationMeta } from "@/interfaces/general";
import { IUser } from "@/interfaces/user-account";

interface IOrderData {
  meta: IPaginationMeta;
  data: Order[];
}

export async function fetchAllDoctors(params?: Record<any, any>): Promise<{doctor: IDoctorUser[]} | null> {
  try {
    return ApiService.get<{doctor: IUser[]}>("/doctors", params);
  } catch (error) {
    throw error;
  }
}
