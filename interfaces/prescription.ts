import { DateTime } from "luxon";
import { IUser } from "./user-account";
import { IDoctorUser } from "./doctors";
import { IAppointment } from "./appointments";
import { IInventory } from "./inventory";

export interface IPrescription {
  id: string;
  userId: string;
  doctorId: string;
  appointmentId: string;
  inventoryId: string;
  inventoryDoseId: string;
  dosageInstructions: string;
  quantity: number;
  duration: string;
  notes: string;
  orderItemId: string | null;
  cartItemId: string | null;
  status: "active" | "completed" | "cancelled";
  createdAt: string;
  updatedAt: string;
  patient?: IUser;
  doctor?: IDoctorUser;
  appointment?: IAppointment;
  inventory?: IInventory
}
