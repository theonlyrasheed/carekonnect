import { ICreateDoctorNotePayload, IDoctorNote } from "@/interfaces/notes";
import ApiService from "./api.service";

interface IDoctorNoteResponse {
  message: string;
  data: IDoctorNote;
}
export async function createDoctorNote(
  payload: ICreateDoctorNotePayload
): Promise<IDoctorNoteResponse | null> {
  return ApiService.post<IDoctorNoteResponse>("/doctors/note", payload);
}
