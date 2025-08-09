import { IDoctorDetail } from "./doctors";
import { ILocationData } from "./location";

export interface ISignupCredentials {
  fullName: string;
  email: string;
  password: string;
  userType: string;
}

export interface IAccountVerificationPayload {
  emailOrPhone: string;
  type: "email";
  code: string;
}

export interface IEmailPayload {
  email: string;
}

export interface IResetForgotPasswordPayload {
  email: string;
  otp: string;
  newPassword: string;
}

export interface IAccessToken {
  abilities: string[];
  expiresAt: string;
  lastUsedAt: string | null;
  name: string | null;
  token: string;
  type: "bearer";
}

export interface IUserProfile {
  id: string;
  userId: string;
  profileType: string;
  bio: string;
  avatarUrl: string;
  medicalHistory: string | null;
  emergencyContact: string | null;
  certifications: string | null;
  yearsOfExperience: number | null;
  department: string | null;
  permissions: string | null;
  rating: number | null;
  totalPatients: number | null;
  totalReviews: number | null;
  consultationFee: number | null;
  workingDays: string[] | null;
  workingHours: string | null;
  visitCount: number | null;
  availableDates: string[] | null;
  availableTimes: string[] | null;
  appointmentTypes: string[] | null;
  createdByAdmin: boolean;
  createdByAdminId: string | null;
  verifiedAccount: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  specializationId: string | null;
}

export interface IUser {
  id: string;
  lastName?: string;
  fullName?: string;
  firstName?: string;
  email: string;
  gender: string;
  dob: string;
  phoneNumber: string | null;
  emailVerified: boolean;
  phoneVerified: boolean | null;
  userRef: string;
  acceptedTerms: boolean | null;
  status: string;
  meta: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  address: string | null;
  location?: ILocationData;
  profile: IUserProfile;
  hmo?: Record<string, any>;
  doctorDetails?: IDoctorDetail
}
