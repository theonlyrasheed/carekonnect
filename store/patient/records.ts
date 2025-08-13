import CallIcon from "@/assets/icons/Call";
import LabIcon from "@/assets/icons/Lab";
import LabIcon2 from "@/assets/icons/Lab2";
import MailIcon from "@/assets/icons/Mail";
import NoteIcon from "@/assets/icons/Note";
import PhoneCallIcon from "@/assets/icons/PhoneCall";
import PrescriptionIcon from "@/assets/icons/Prescription";
import { APP_ROUTES } from "@/config/routes";

export const patientRecords = [
  {
    name: "Prescriptions",
    icon: PrescriptionIcon,
    route: APP_ROUTES.PATIENTS.PATIENT_DETAILS,
  },

  {
    name: "Lab Results",
    icon: LabIcon,
    route: APP_ROUTES.PATIENTS.PATIENT_DETAILS,
  },
  {
    name: "Medical History",
    icon: NoteIcon,
    route: APP_ROUTES.PATIENTS.MEDICAL_HISTORY,
  },
  // {
  //   name: "Message",
  //   icon: MailIcon,
  //   route: APP_ROUTES.PATIENTS.PATIENT_DETAILS,
  // },
  // {
  //   name: "Emergency Call",
  //   icon: PhoneCallIcon,
  //   route: APP_ROUTES.PATIENTS.PATIENT_DETAILS,
  // },
  // {
  //   name: "Video",
  //   icon: CallIcon,
  //   route: APP_ROUTES.PATIENTS.PATIENT_DETAILS,
  // },
];
