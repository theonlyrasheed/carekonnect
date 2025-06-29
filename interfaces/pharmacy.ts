import { DateTime } from "luxon";
import { IAccountDetails, IOpeningHours, IWorkingHours } from "./general";
import { IUser } from "./user-account";
import { IInventory } from "./inventory";

export interface ISinglePharmacy {
  avatarurl: string;
  distance: number;
  id: string;
  name: string;
  rating: string | number;
}

export interface IPharmacySpecialization {
  id: string;
  laboratoryDetailsId: string;
  service: {
    description: string;
    id: string;
    name: string;
    value: string;
  };
}

export interface IPharmacy {
  id: string;
  userId: string;
  name: string;
  bio?: string;
  avatarurl?: string;
  coverImageUrl?: string;
  phoneNumbers?: string[];
  emails?: string[];
  longitude?: number;
  latitude?: number;
  servicesOffered?: string;
  emergencyServicesAvailable?: boolean;
  telemedicineEnabled?: boolean;
  consultationFee?: number;
  contactNumber?: string;
  email?: string;
  verified?: boolean;
  accountStatus: "Active" | "Suspended" | "Pending";
  rating?: number;
  adminNotes?: string;
  accountDetails: IAccountDetails;
  adminId?: string;
  organizationId?: string;
  address?: string;
  registrationNumber: string | null;
  foundedAt: string | null;
  openingHours: IOpeningHours | null;
  specialization: IPharmacySpecialization[];
  deliveryFeePerKm: number;

  totalPatients: number;
  totalReviews: number;

  createdAt: string;
  updatedAt: string;

  // Related user
  user: IUser;

  // Related services
  pharmacyServices: string[];
}


export interface IDose {
  id: string;
  inventoryId: string;
  unit: string;        // e.g. "mg"
  form: string;        // e.g. "tablet"
  strength: number;    // e.g. 500
  price: number;       // in the smallest currency unit (e.g. kobo, cents)
  quantity: number
}

export interface IPharmacyDrug {
  createdAt: string;
  description: string;
  doses: IDose[];
  howToUse: string;
  id: string;
  ingredients: string;
  manufacturer: string;
  name: string;
  pharmacyId: string;
  status: "In Stock" | "Out of Stock" | string;
  thumbnail: string;
}

export interface IPharmacyDetails {
  id: string;
  userId: string;
  name: string;
  bio?: string;
  avatarUrl?: string;
  coverImageUrl?: string;
  phoneNumbers?: string[];
  emails?: string[];
  longitude?: number;
  latitude?: number;
  servicesOffered?: string;
  emergencyServicesAvailable?: boolean;
  telemedicineEnabled?: boolean;
  consultationFee?: number;
  contactNumber?: string;
  email?: string;
  verified?: boolean;
  // accountStatus: AccountStatus
  rating?: number;
  admin_notes?: string;
  accountDetails: IAccountDetails;
  adminId?: string;
  organizationId?: string;
  address?: string;
  registrationNumber: string | null;
  foundedAt: DateTime | null;
  openingHours: IOpeningHours | null;
  specialization: string[];
  deliveryFeePerKm: number;

  user?: IUser;
  inventories?: IInventory[];
  workingHours?: IWorkingHours[];
}
