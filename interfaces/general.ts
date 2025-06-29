import { IUser } from "./user-account";

export type IButtonVariant = "primary" | "secondary" | "tertiary" | "danger";

export interface IHMOProvider {
  providerName: string;
  membershipID: string;
  policyNumber: string;
  planName: string;
}

export interface IServices {
  id: string;
  name: string;
  value: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface IPaginationMeta {
  total: number;
  perPage: number;
  currentPage: number;
  lastPage: number;
  firstPage: number;
  firstPageUrl: string;
  lastPageUrl: string;
  nextPageUrl: string | null;
  previousPageUrl: string | null;
}

export interface IReview {
  id: string;
  userId: string;
  doctorId: string;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
  reviewer: IUser;
}

export interface IUserReview {
  userId: string;
  reviewerId: string;
  comment: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  rating: number;
  id: string;
  reviewer: {
    id: string;
    firstName: string;
    lastName: string;
    fullName: string;
  };
}

export interface IWorkingHours {
  end: string;
  start: string;
}

export interface IAccountDetails {
  accountName: string;
  accountNumber: string;
  bankName: string;
}

export interface IOpeningHours {
  saturdays?: IWorkingHours;
  sundays?: IWorkingHours;
  weekdays: IWorkingHours;
}
