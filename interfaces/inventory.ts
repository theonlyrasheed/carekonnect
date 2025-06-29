import { DateTime } from "luxon";

export type IDoseUnit = "mg" | "ml" | "mcg" | "g" | "mEq";

export type IDoseForm =
  | "tablet"
  | "capsule"
  | "syrup"
  | "injection"
  | "cream/ointment"
  | "gel"
  | "suspension"
  | "drops"
  | "patch"
  | "suppository"
  | "solution"
  | "powder"
  | "inhalation"
  | "lozenge"
  | "spray";

export interface IInventoryDose {
  inventoryId: string;
  unit: IDoseUnit;
  form: IDoseForm;
  strength: number;
  type: string;
  price: number;
  quantity: number;

  // Optional relationship objects
  inventory?: IInventory;
  //   discount?: Discount;
}

export type InventoryStatus = "In Stock" | "Out of Stock" | "Discontinued";

export interface IInventory {
  id: string;
  pharmacyId: string;
  name: string;
  thumbnail: string | null;
  images: string[];
  ingredients: string | null;
  keyFeatures: string | null;
  howToUse: string | null;
  description?: string;
  sku?: string;
  barcode?: string;
  manufacturer?: string;
  expirationDate?: string;
  storageLocation?: string;
  reorderLevel?: number;
  reorderQuantity?: number;
  status: InventoryStatus;
  addedByAdmin?: boolean;
  addedByAdminId?: string;
}
