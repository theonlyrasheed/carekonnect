import { IDose } from "./pharmacy";

export interface IMedication {
  id: string;
  pharmacyId: string;
  name: string;
  description: string;
  quantity: number;
  price: string;
  images: string[]
  rating?: number
  doses?: IDose[]
  totalReviews?: number
  numInStock?: number
  sku: string;
  barcode: string;
  manufacturer: string;
  expirationDate: string;
  storageLocation: string;
  reorderLevel: number;
  reorderQuantity: number;
  status: "In Stock" | "Out of Stock" | "Discontinued";
  addedByAdmin: boolean;
  addedByAdminId: string | null;
  createdAt: string;
  updatedAt: string;
}
