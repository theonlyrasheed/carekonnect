import env from "@/env";
import { IAppointmentApi, IMeetingAppointmentApi } from "@/interfaces/doctors";

export const generateMeetingUrl = (
  appointment: IAppointmentApi | IMeetingAppointmentApi
) => {
  const url = env.MEETING_URL;
  const signature = "signature" in appointment ? appointment.signature : "";
  return `${url}/${appointment.appointmentRef}?&id=${appointment.id}&authorization=${signature}`;
};
