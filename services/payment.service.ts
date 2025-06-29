import { IPaginationMeta } from "@/interfaces/general";
import ApiService from "./api.service";

export function triggerPayment<T extends object,  R = any>(payload: T): Promise<R | null> {
  try {
    return ApiService.post(
      `/payment`, payload
    );
  } catch (error) {
    console.log("error: ", error)
    throw error;
  }
}

export function confirmPayment(payload: {provider: string, reference: string}): Promise<any | null> {
  try {
    return ApiService.post(
      `/transaction`, payload
    );
  } catch (error) {
    console.log("error: ", error)
    throw error;
  }
}