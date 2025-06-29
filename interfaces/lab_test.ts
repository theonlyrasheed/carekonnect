import { DateTime } from "luxon";
import { IUser } from "./user-account";
import { ILabOpeningHours } from "./laboratory";

export interface IBookLabTest {
  id: string;
  userId: string;
  laboratoryTestId: string;
  transactionId: string;
  laboratoryDetailsId: string;
  laboratoryReviewId: string;
  mode: ILabTestMode;
  sampleType: string;
  sampleId: string;
  status: IBookLabTestStatus;
  testNumber: string;
  cancellationReason?: string;
  meta?: string;
  resultUrl?: string;
  resultFileName?: string;
  resultFileSize?: number;
  price?: number;
  resultNotes?: string;
  comments?: string | null;
  appointmentAt: DateTime;
  paidAt: DateTime;
  collectedAt: DateTime;
  completedAt: DateTime;
  cancelledAt: DateTime;
  confirmedAt: DateTime;
  settledAt: DateTime;

  // Optional: relationships (can be expanded based on need)
  user?: IUser;
  laboratoryDetails?: any;
  laboratoryTest?: any;
  laboratoryReview?: any;
  transaction?: any;
  testSamples?: any[];
}

export type ILabTestMode = "home" | "lab";

export type IBookLabTestStatus =
  | "Pending"
  | "Completed"
  | "Cancelled"
  | "Processing"
  | "Reviewing";

export interface ILaboratoryTest {
  id: string;
  laboratoryDetailsId: string;
  name: string;
  price: number;
  description: string;
  instruction: string;
  status: "Active" | "Inactive";
  homeCollectionFee: number | null;
}


export interface ILaboratoryDetail {
  id: string
  userId: string
  organizationId: string
  name: string
  bio: string
  rating: number
  avatarUrl: string
  coverImageUrl: string
  address: string
  registrationNumber: string
  longitude: number
  latitude: number
  phoneNumbers: string[]
  emails: string[]
  accountStatus: 'Active' | 'Suspended' | 'Pending'
//   accountDetails: BankingDetails
  openingHours: ILabOpeningHours
  adminId?: string
  foundedAt: DateTime
}


export interface IPatientTestSample {
  sampleTypeId: string
  bookLabTestId: string
  laboratoryDetailsId: string
  shortId: string
  status: 'Processing' | 'Alert Generated' | 'Completed'
  collectionAt: DateTime
}


