import { IAppointmentApi } from "./doctors";
import { IInventory } from "./inventory";
import { ILaboratoryTest } from "./lab_test";
import { IUser } from "./user-account";

export type NoteType = 'patient' | 'appointment' | 'lab_test' | 'drug';


export interface ICreateDoctorNotePayload {
  patientId: string;
  appointmentId?: string;
  labTestId?: string;
  drugId?: string;
  noteType?: NoteType | string;
  content: string;
  symptoms?: string;
  history?: string;
  treatmentPlan?: string;
  diagnosis?: string;
}


export interface IDoctorNote {
  id: string;
  doctorId: string;
  patientId: string;
  appointmentId?: string | null;
  labTestId?: string | null;
  drugId?: string | null;
  noteType?: NoteType | null; // 'patient' | 'appointment' | 'lab_test' | 'drug'
  content: string;
  createdAt: string;    
  updatedAt: string;
  doctor?: IUser;
  patient?: IUser;
  appointment?: IAppointmentApi;
  labTest?: ILaboratoryTest;
  drug?: IInventory;
}
