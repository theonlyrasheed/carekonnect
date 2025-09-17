import { ComponentType, SVGProps } from "react";
import { IStats } from "./Pagination";
import { ILocationData } from "./location";
import { IUser } from "./user-account";
import { IAppointmentStatus, IMeeting } from "./appointments";
import { IPrescription } from "./prescription";

export type MonthAbbrev =
  | "Jan"
  | "Feb"
  | "Mar"
  | "Apr"
  | "May"
  | "Jun"
  | "Jul"
  | "Aug"
  | "Sep"
  | "Oct"
  | "Nov"
  | "Dec";

export type WeekdayAbbrev =
  | "Mon"
  | "Tue"
  | "Wed"
  | "Thu"
  | "Fri"
  | "Sat"
  | "Sun";

export interface IDoctorstats {
  analytics: {
    monthly: Partial<Record<MonthAbbrev, Record<string, unknown>>>;
    weekly: Partial<Record<WeekdayAbbrev, Record<string, unknown>>>;
  };
  appointment: {
    cancelled: number;
    completed: number;
    patients: number;
    pending: number;
    rescheduled: number;
    upcoming: number;
  };
  completionPercentage: number;
  isComplete: boolean;
  missingFields: string[] | null;
  user: IDoctorUser;
  userMeta: {
    device: {
      client: Record<string, unknown>;
      device: Record<string, unknown>;
      os: Record<string, unknown>;
    };
    location: ILocationData & { location?: Record<string, unknown> };
    validAddress: string;
  };
}

export interface IDoctor {
  id: number;
  name: string;
  specialization: string;
  starRating: number;
  distance: number;
  imageSource: any;
}

export interface ISpecialty {
  id: number;
  specialty: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>; // SVG Icon
}

export interface IDoctorUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  clinicName: string;
  phoneNumber: string | null;
  emailVerified: boolean;
  phoneVerified: boolean | null;
  userRef: string;
  acceptedTerms: boolean | null;
  status: string;
  meta: any | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  address: string | null;
  doctorDetails: IDoctorDetail;
  location?: ILocationData;
  users: IUser;
}

interface DoctorStats extends IStats {
  patients: any;
  appointments: any;
}
export interface IDoctorDetail {
  id: string;
  userId: string;
  medicalLicenseNumber: string | null;
  licenseIssuingAuthority: string | null;
  licenseStartDate: string | null;
  licenseEndDate: string | null;
  yearsOfExperience: number | null;
  certifications: string | null;
  education: string | null;
  spokenLanguages: string | null;
  patientRating: number | null;
  preferredPatientTypes: string | null;
  emergencyCallsAvailable: boolean | null;
  accountStatus: string | null;
  verified: boolean;
  profileCompletionPercentage: number;
  researchPublications: string | null;
  awardsAchievements: string | null;
  memberships: string | null;
  adminNotes: string | null;
  affiliatedHospitals: string | null;
  clinicName: string | null;
  consultationFee: string | null;
  locations: string | null;
  telemedicineEnabled: boolean | null;
  workingHours: string | null;
  appointmentSlotDuration: string | null;
  createdAt: string;
  updatedAt: string;
  visitCount: number;
  createdByAdmin: boolean;
  bio: string | null;
  avatarUrl: string | null;
  rating: number | null;
  services: IService[];
  specializations: ISpecialization[];
  stats: DoctorStats;
  users: IUser;
}

export interface IAppointmentApi {
  id: string;
  timeAvailabilityId: string;
  userId: string;
  bookedById: string;
  appointmentDate: string;
  appointmentRef: string;
  startTime: string;
  endTime: string;
  status: IAppointmentStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
  appointmentStartAt: string;
  appointmentEndAt: string;
  fee: number | null;
  timeAvailability: ITimeAvailability;
  comments: IComment[];
  prescriptions: IPrescription[];
  doctor: IDoctorUser;
  consultationType: "Online" | "In-Person";
  user: IUser;
  meetings: IMeeting | null;
  doctorStatus?:
    | "pending"
    | "accepted"
    | "rejected"
    | "cancelled"
    | "reschedule";
}

export interface IMeetingAppointmentApi {
  appointmentRef: string;
  id: string;
  appointmentStartAt: string;
  notes: string;
  appointmentRefInt: number;
  status: string;
  appointmentEndAt: string;
  userId: string;
  title: string;
  leaveUrl: string;
  doctorAvatar: string;
  doctorId: string;
  doctorName: string;
  patientId: string;
  patientName: string;
  dateTime: string;
  signature: string;
  meetings: null;
  timeAvailability: null;
  topic: string;
  sessionId: string;
  me: IUser;
}
export interface IComment {
  comment: string;
  createdAt: string;
}

// export interface IPrescription {
//   name: string;
//   dosage: string;
//   frequency: string;
//   duration: string;
//   notes: string;
//   createdAt: string;
// }

export interface IReview {
  comment: string;
  rating: number;
  createdAt: string;
  reviewer: any;
}

export interface ITimeAvailability {
  id: string;
  isRecurring: boolean;
  recurringDays: string[] | null;
  isAvailable: boolean;
  createdByAdmin: boolean;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  doctorDetailId: string;
  doctorDetails: IDoctorDetail;
  startDateTime: string;
  endDateTime: string;
  duration: string;
  fee: number;
}

export interface ISpecialization {
  id: string;
  name: string;
  value: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface IService {
  id: string;
  name: string;
}
