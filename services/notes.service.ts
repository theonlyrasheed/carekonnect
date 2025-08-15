import { ICreateDoctorNotePayload, IDoctorNote } from "@/interfaces/notes";
import ApiService from "./api.service";

interface IDoctorNoteResponse {
  message: string;
  data: IDoctorNote;
}
export async function createDoctorNote(
  payload: ICreateDoctorNotePayload
): Promise<IDoctorNoteResponse | null> {
  try {
    return ApiService.post<IDoctorNoteResponse>("/doctors/note", payload);
  } catch (error) {
    throw error;
  }
}

export async function fetchPatientNotes(
  patientId: string,
  appointmentId?: string
): Promise<IDoctorNote[] | null> {
  const params = new URLSearchParams();
  params.append("patientId", patientId);
  if (appointmentId) {
    params.append("appointmentId", appointmentId);
  }
  return ApiService.get<IDoctorNote[]>(`/doctors/note?${params.toString()}`);
}

export async function fetchPatientNoteById(
  noteId: string
): Promise<IDoctorNoteResponse | null> {
  return ApiService.get<IDoctorNoteResponse>(`/doctors/note/${noteId}`);
}
