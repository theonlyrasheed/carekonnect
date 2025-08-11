export type NoteType = 'patient' | 'appointment' | 'lab_test' | 'drug';

export interface CreateDoctorNotePayload {
  patientId: string; // uuid
  appointmentId?: string; // uuid (required if labTestId & drugId missing)
  labTestId?: string; // uuid (required if appointmentId & drugId missing)
  drugId?: string; // uuid (required if appointmentId & labTestId missing)
  noteType?: NoteType;
  content: string;
}

export interface DoctorNoteResponse {
  id: string;
  content: string;
  noteType: NoteType | null;
  patientId: string;
  appointmentId?: string | null;
  labTestId?: string | null;
  drugId?: string | null;
  createdAt: string;
  updatedAt: string;
}
