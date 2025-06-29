import { Float } from "react-native/Libraries/Types/CodegenTypes";
import { IDose } from "./pharmacy";
import { ReactNode } from "react";

export interface ICartPayload {
    inventoryId?: string;
    quantity: number;
    laboratoryTestId?: string;
    inventoryDoseId?: string;
    mode?: "home" | "lab";
    appointmentAt?: string
  }

  export interface ICartCheckoutPayload {
    deliveryType: 'home' | 'pick up'
    name: string
    phoneNumber: string
    latitude: Float
    longitude: Float
    address: string
  }
  
export interface IUpdateCartItemPayload {
  quantity: number,
  appointmentAt?: string
  mode?: "lab" | "home"
  comments?: string
  inventoryDoseId?: string
}

export interface ICartLaboratoryTest {
  createdAt: string;
  deletedAt: string | null;
  description: string;
  homeCollectionFee: number;
  id: string;
  instruction: string;
  laboratoryDetailsId: string;
  name: string;
  price: number;
  status: string;
  updatedAt: string;
}

export interface ICartItem {
  appointmentAt: string | null;
  cartId: string;
  createdAt: string;
  dose: IDose; // Replace `any` with the correct type
  id: string;
  inventory: any; // Replace `any` with the correct type
  inventoryDoseId: string;
  inventoryId: string;
  laboratoryTest: ICartLaboratoryTest;
  laboratoryTestId: string | null;
  mode: string | null;
  prescriptionId: string | null;
  price: string;
  pricePerItem: string;
  quantity: number;
  updatedAt: string;
}

export interface IMedicineCartItem {
  address: string | null;
  createdAt: string;
  deliveryFee: number | null;
  deliveryFeeSummary: string | null;
  deliveryType: string | null;
  id: string;
  items: ICartItem[];
  latitude: number | null;
  longitude: number | null;
  name: string | null;
  phoneNumber: string | null;
  status: string;
  totalAmount: string;
  type: string;
  updatedAt: string;
  userId: string;
}

export interface Dose {
  createdAt: string;
  form: string;
  id: string;
  inventoryId: string;
  price: number;
  quantity: number;
  strength: number;
  type: string | null;
  unit: string;
  updatedAt: string;
}

export interface Inventory {
  addedByAdmin: boolean;
  addedByAdminId: string | null;
  barcode: string | null;
  createdAt: string;
  deletedAt: string | null;
  description: string;
  doses: Dose[]; // Assumes all doses follow the same structure
  expirationDate: string | null;
  howToUse: string;
  id: string;
  images: string[];
  ingredients: string;
  keyFeatures: string;
  manufacturer: string;
  name: string;
  pharmacyId: string;
  reorderLevel: number | null;
  reorderQuantity: number | null;
  sku: string | null;
  status: string;
  storageLocation: string;
  thumbnail: string;
  updatedAt: string;
}

export interface ICartNavItem {
  title: string;
  route: string;
  icon: ReactNode;
  count: number;
}