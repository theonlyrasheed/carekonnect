import { Order } from "@/interfaces/order";
import ApiService from "./api.service";
import { IPaginationMeta } from "@/interfaces/general";

interface IOrderData {
  meta: IPaginationMeta;
  data: Order[];
}

export async function fetchOrders(): Promise<IOrderData | null> {
  try {
    return ApiService.get<IOrderData>(`/order`);
  } catch (error) {
    throw error;
  }
}

export async function fetchOrderById(id: string): Promise<Order | null> {
  try {
    return ApiService.get<Order>(`/order/${id}`);
  } catch (error) {
    throw error;
  }
}
