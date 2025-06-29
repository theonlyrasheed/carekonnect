import { IUser } from "./user-account";

// export interface ILaboratory {
//   id: string;
//   userId: string;
//   name: string;
//   licenseNumber: string;
//   licenseIssuingAuthority: string | null;
//   licenseStartDate: string | null;
//   licenseEndDate: string | null;
//   bio: string | null;
//   avatarUrl: string | null;
//   location: string | null;
//   longitude: number | null;
//   latitude: number | null;
//   contactNumber: string | null;
//   email: string | null;
//   verified: boolean;
//   accountStatus: string;
//   affiliatedHospitals: any | null;
//   adminNotes: string | null;
//   createdByAdmin: boolean;
//   createdByAdminId: string;
//   createdAt: string;
//   updatedAt: string;
//   user: IUser;
// }

export interface ILab {
  avatarurl: string;
  distance: number;
  id: string;
  name: string;
  rating: string;
}

export interface ILabService {
  id: string;
  laboratoryDetailsId: string;
  service: {
    description: string;
    id: string;
    name: string;
    value: string;
  };
  serviceId: string;
}

export interface ILabReview {
  createdAt: string;
  deletedAt: string | null;
  id: string;
  laboratoryDetailsId: string;
  rating: number;
  review: string;
  updatedAt: string;
  user: IUser;
  userId: string;
}

export interface ILabWorkingHours {
  end: string;
  start: string;
}

export interface ILabAccountDetails {
  accountName: string;
  accountNumber: string;
  bankName: string;
}

export interface ILabOpeningHours {
  saturdays?: ILabWorkingHours;
  sundays?: ILabWorkingHours;
  weekdays: ILabWorkingHours;
}

export interface ILaboratory {
  id: string;
  userId: string;
  name: string;
  bio: string | null;
  avatarurl: string | null;
  coverImageUrl: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  emails: string[];
  phoneNumbers: string[];
  rating: string;
  accountStatus: string;
  accountDetails: ILabAccountDetails;
  openingHours: ILabOpeningHours;
  totalPatients: number;
  totalReviews: number;
  organizationId: string | null;
  registrationNumber: string | null;
  foundedAt: string | null;
  deletedAt: string | null;
  adminId: string;
  createdAt: string;
  updatedAt: string;
  laboratoryServices: ILabService[];
  user: IUser;
}

export interface ILab {
  avatarurl: string;
  distance: number;
  id: string;
  name: string;
  rating: string;
}

export interface ILabService {
  id: string
  laboratoryDetailsId: string
  service: {
    description: string
    id: string
    name: string,
    value:string
  }
  serviceId: string
}

export interface ILabReview {
  createdAt: string,
  deletedAt: string | null,
  id: string,
  laboratoryDetailsId: string,
  rating: number,
  review: string,
  updatedAt: string,
  user: IUser,
  userId: string
}

export interface ILabWorkingHours {
  end: string,
  start: string
}

export interface ILabOpeningHours {
  saturdays?: ILabWorkingHours
  sundays?: ILabWorkingHours
  weekdays: ILabWorkingHours
}

export interface ILabTest {
  createdAt: string;
  deletedAt: null;
  description: string;
  homeCollectionFee: null | number;
  id: string;
  instruction: string;
  laboratoryDetails: ILabDetail;
  laboratoryDetailsId: string;
  name: string;
  price: number;
  status: string;
  updatedAt: string;
}

interface ILabDetail{
  id: string;
  name: string;
  openingHours: ILabOpeningHours;
  address?: string | null | undefined;
}

export interface ILabAppointment {
  testId: string;
  testName: string;
  labName: string;
  testNumber?: string | null;
  labAddress?: string | null;
  date: string;
  time: string;
  amount: number;
  homeAddress?: string;
}
