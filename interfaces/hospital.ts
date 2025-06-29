import { ILaboratory } from "./laboratory";
import { IDoctorDetail } from "./doctors";

export interface IHospital {
    id: string;
    name: string
    thumbnailUrl: string;
    rating: number;
    address: string;
    isAlwaysOpen: boolean;
    patientNumber: string;
    distance: number;
    departments: {
        id: string;
        name: string;
    }[];
  }

interface IHospitalFacility {
    createdAt: string
    description: string
    icon: string | null
    id: string
    name: string
    updatedAt: string
}

export interface IHospitalDepartment {
    createdAt: string
    department: IHospitalFacility,
    departmentId: string
    id: string
    organizationId: string
    updatedAt: string
}

export interface IHospitalProfile {
    accountDetails: {
       accountName: string
       accountNumber: string,
       bankName: string
    },
    address: string
   adminId: string
   bio: string
   createdAt: string
   deletedAt: null,
   departments: IHospitalDepartment[]
   distance: number
   doctors: IDoctorDetail[],
   documents: {
      name: string
      type: string
      url: string
   }[],
   emails: string[],
   emergencyServices: false,
   facilities: {
    createdAt: string,
    facility: IHospitalFacility
    facilityId: string
    id: string
    organizationId: string
    updatedAt: string
    }[],
   foundedAt: string
   id: string
   images: string[],
   isAlwaysOpen: true,
   laboratories: ILaboratory[],
    latitude: string;
    longitude: string;
    meta: string;
    name: string;
    openingHours: null;
    parentId: null;
    patientNumber: string;
    pharmacies: any[];
    phoneNumbers: string[];
    rating: number;
    status: string;
    thumbnailUrl: string;
    totalReviews: number;
    updatedAt: string;
    userId: string;
 }