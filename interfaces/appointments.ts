
export type IAppointmentStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "ongoing"
  | "upcoming"
  | "rescheduled"
  | "completed";
export interface IAppointment {
  id: string;
  hospitalName: string;
  appointmentStartAt: string;
  appointmentDate: string;
  doctorName: string;
  firstName?: string;
  lastName?: string;
  appointmentStatus:  IAppointmentStatus
  paymentStatus?: "paid" | "unpaid";
}

export enum APPOINTMENTTABS {
  PENDING = "Pending",
  DELIVERED = "Delivered",
  CANCELLED = "Cancelled",
}

// export type AppointmentStatuses = "Ongoing" | "Completed" | "Upcoming";

export interface IAppointmentSlotEntry {
  id: string;
  time24: string;
  time: string;
  date: string;
  today: string;
  duration: string;
}

export interface IAppointmentSlot {
  [date: string]: IAppointmentSlotEntry[];
}

interface IAppointmentSlotsResponse {
  appointmentSlot: IAppointmentSlot;
}


export interface IMeeting {
  appointmentId: string;
  appointmentRef: string;
  createdAt: string;
  id: string;
  meta: MeetingMeta;
  type: string;
  updatedAt: string;
  zoom: ZoomMeeting;
}

interface MeetingMeta {
  meetingId: number;
  meetingPassword: string;
  meetingUrl: string;
}

interface ZoomMeeting {
  agenda: string;
  created_at: string;
  creation_source: string;
  duration: number;
  encrypted_password: string;
  h323_password: string;
  host_email: string;
  host_id: string;
  id: number;
  join_url: string;
  password: string;
  pre_schedule: boolean;
  pstn_password: string;
  settings: any; 
  start_url: string;
  status: string;
  timezone: string;
  topic: string;
  type: number;
  uuid: string;
}