import { IPharmacy } from "./pharmacy";
import { Inventory } from "./cart";

export interface IOrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  type: "drug" | "test";
  image?: string;
}

export interface IOrder {
  id: string;
  items: IOrderItem[];
  totalAmount: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  paymentStatus: "pending" | "paid" | "failed";
  paymentMethod?: string;
  deliveryAddress?: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  pharmacyId?: string;
  laboratoryId?: string;
  trackingNumber?: string;
  estimatedDeliveryDate?: string;
  notes?: string;
}

export interface IOrderPayload {
  items: {
    id: string;
    quantity: number;
    type: "drug" | "test";
  }[];
  deliveryAddress?: string;
  paymentMethod?: string;
  notes?: string;
} 

interface OrderItem {
  createdAt: string;
  id: string;
  inventoryDoseId: string;
  inventoryId: string;
  orderId: string;
  prescriptionId: string | null;
  price: string;
  pricePerItem: string;
  quantity: number;
  updatedAt: string;
  inventory: Inventory
}

export interface Order {
  address: string;
  cancelledAt: string | null;
  cancelledReason: string | null;
  completedAt: string | null;
  confirmedAt: string | null;
  createdAt: string;
  deliveryFee: number;
  deliveryFeeSummary: any[]; // Replace with actual type if known
  deliveryType: string;
  id: string;
  latitude: string;
  longitude: string;
  name: string;
  orderItems: OrderItem[];
  outForDeliveryAt: string | null;
  pharmacy: IPharmacy;
  pharmacyId: string;
  phoneNumber: string;
  processedAt: string | null;
  settledAt: string | null;
  status: string;
  totalAmount: string;
  transactionHistoryId: string;
  updatedAt: string;
  userId: string;
}
