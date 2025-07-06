import { IAppointmentApi } from "./doctors";
import { IUserProfile } from "./user-account";

export interface IPatient {
  appointment: IAppointmentApi;
  profile: IUserProfile;
  id: string;
  firstName: string;
  lastName: string;
  status: string;
  gender: string;
}
