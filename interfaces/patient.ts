import { IAppointmentApi } from "./doctors";
import { IBookLabTest } from "./lab_test";
import { IUserProfile } from "./user-account";

export interface IPatient {
  acceptedTerms: any;
  address: any;
  appointments: IAppointmentApi[];
  bookLabTest: IBookLabTest[];
  createdAt: string;
  deletedAt: string | null;
  dob: string;
  email: string;
  emailVerified: boolean;
  emergencyContact: any;
  firstName: string;
  fullName: string;
  gender: string;
  hmo: any;
  id: string;
  lastName: string;
  location: {
    lat: number;
    long: number;
    location: {
      address: string;
      lat: number;
      long: number;
    };
  };
  meta: any;
  phoneNumber: string | null;
  phoneVerified: boolean | null;
  profile: IUserProfile;
  status: string;
  updatedAt: string;
  userRef: string;
  userType: string;
}

// Medical Record Types (aligned with backend model)
export interface IMedication {
  name: string;
  dosage?: string;
  frequency?: string;
  notes?: string;
}

export interface IAllergies {
  drug_allergies: string[];
  food_allergies: string[];
  environmental_allergies: string[];
  latex_allergy: boolean;
  other_allergies: string[];
}

export interface IChronicConditions {
  conditions: string[];
  other_conditions: { name: string; details?: string }[];
}

export interface ISurgery {
  type: string;
  year: number;
  notes?: string;
}

export interface ILifestyleFactors {
  smoking: {
    status: boolean;
    frequency?: string;
  };
  alcohol: {
    status: boolean;
    frequency?: string;
  };
}

export interface IGynecologicalHistory {
  is_pregnant?: boolean;
  last_menstrual_period?: string;
  notes?: string;
}

export interface IFamilyHistoryCondition {
  name: string;
  relation: string;
  details?: string;
}

export interface IFamilyHistory {
  has_history: boolean;
  conditions: IFamilyHistoryCondition[];
}

export interface IMedicalHistory {
  userId: string;
  currentMedications: IMedication[];
  allergies: IAllergies;
  chronicConditions: IChronicConditions;
  surgicalHistory: ISurgery[];
  lifestyleFactors: ILifestyleFactors;
  gynecologicalHistory?: IGynecologicalHistory;
  familyHistory: IFamilyHistory;
}

export type IMedicalHistoryRecord = IMedicalHistory;
