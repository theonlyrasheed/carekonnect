import ApiService from './api.service';
import { CreateDoctorNotePayload, DoctorNoteResponse } from '@/interfaces/notes';

export async function createDoctorNote(payload: CreateDoctorNotePayload) {
  return ApiService.post<DoctorNoteResponse>('/doctor-notes', payload);
}
