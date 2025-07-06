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
